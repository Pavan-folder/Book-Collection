import { Injectable, Logger, Inject, Optional } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { PlaywrightCrawler, Dataset, PuppeteerCrawler } from 'crawlee';
import { Navigation } from '../entities/navigation.entity';
import { Category } from '../entities/category.entity';
import { Product } from '../entities/product.entity';
import { ProductDetail } from '../entities/product-detail.entity';
import { Review } from '../entities/review.entity';
import { ScrapeJob } from '../entities/scrape-job.entity';
import type { Cache } from 'cache-manager';
import { InjectQueue } from '@nestjs/bullmq';
import { Queue } from 'bullmq';
import { setTimeout } from 'timers/promises';

@Injectable()
export class ScrapingService {
  private readonly logger = new Logger(ScrapingService.name);

  constructor(
    @InjectRepository(Navigation)
    private navigationRepo: Repository<Navigation>,
    @InjectRepository(Category)
    private categoryRepo: Repository<Category>,
    @InjectRepository(Product)
    private productRepo: Repository<Product>,
    @InjectRepository(ProductDetail)
    private productDetailRepo: Repository<ProductDetail>,
    @InjectRepository(Review)
    private reviewRepo: Repository<Review>,
    @InjectRepository(ScrapeJob)
    private scrapeJobRepo: Repository<ScrapeJob>,
    @Optional() @Inject('CACHE_MANAGER')
    private cacheManager?: Cache,
    @Optional() @InjectQueue('scraping')
    private scrapingQueue?: Queue,
  ) {}

  async scrapeNavigation(): Promise<void> {
    try {
      // Check cache to avoid duplicate scraping within TTL
      const cacheKey = 'scrape:navigation';
      if (this.cacheManager) {
        const cached = await this.cacheManager.get(cacheKey);
        if (cached) {
          this.logger.log('Navigation scrape skipped due to cache');
          return;
        }
      }

      // Add job to queue instead of direct scraping
      if (this.scrapingQueue) {
        await this.scrapingQueue.add('navigation', { url: 'https://www.worldofbooks.com/' });
      }

      // Set cache with TTL (e.g., 1 hour)
      if (this.cacheManager) {
        await this.cacheManager.set(cacheKey, true, 3600);
      }
    } catch (error) {
      this.logger.error('Error in scrapeNavigation:', error);
      throw error;
    }
  }

  async scrapeCategories(navigationId: number): Promise<void> {
    this.logger.log(`Scraping categories for navigation ${navigationId}`);

    const navigation = await this.navigationRepo.findOne({ where: { id: navigationId } });
    if (!navigation) {
      this.logger.warn(`Navigation with id ${navigationId} not found`);
      return;
    }

    // Create a category for the navigation subject
    const categorySlug = navigation.slug;
    let category = await this.categoryRepo.findOne({ where: { slug: categorySlug } });
    if (!category) {
      category = this.categoryRepo.create({
        title: navigation.title,
        slug: categorySlug,
        navigation: { id: navigationId },
        productCount: 0,
        lastScrapedAt: new Date(),
      });
      await this.categoryRepo.save(category);
      this.logger.log(`Saved new category: ${navigation.title}`);
    } else {
      category.lastScrapedAt = new Date();
      await this.categoryRepo.save(category);
      this.logger.log(`Updated category: ${navigation.title}`);
    }

    // Now scrape products for this category
    await this.scrapeProducts(category.id);
  }

  async scrapeProducts(categoryId: number): Promise<void> {
    this.logger.log(`Scraping products for category ${categoryId}`);

    const category = await this.categoryRepo.findOne({ where: { id: categoryId }, relations: ['navigation'] });
    if (!category) {
      this.logger.warn(`Category with id ${categoryId} not found`);
      return;
    }

    // Fetch from OpenLibrary API
    const subject = category.navigation.slug;
    const apiUrl = `https://openlibrary.org/subjects/${subject}.json?limit=50`;

    try {
      const response = await fetch(apiUrl);
      const data = await response.json();

      const works = data.works || [];

      for (const work of works) {
        const sourceId = work.key; // e.g., /works/OL123W
        const title = work.title;
        const authors = work.authors?.map((a: any) => a.name).join(', ') || 'Unknown Author';
        const fullTitle = `${title} by ${authors}`;

        // Image URL
        let imageUrl = '';
        if (work.cover_id) {
          imageUrl = `https://covers.openlibrary.org/b/id/${work.cover_id}-L.jpg`;
        } else if (work.cover_edition_key) {
          imageUrl = `https://covers.openlibrary.org/b/olid/${work.cover_edition_key}-L.jpg`;
        }

        const sourceUrl = `https://openlibrary.org${work.key}`;

        const existing = await this.productRepo.findOne({ where: { sourceId } });
        if (!existing) {
          const newProduct = this.productRepo.create({
            title: fullTitle,
            sourceId,
            price: 0, // No price in OpenLibrary
            currency: 'USD',
            imageUrl,
            sourceUrl,
            category: { id: categoryId },
            lastScrapedAt: new Date(),
          });
          await this.productRepo.save(newProduct);
          this.logger.log(`Saved new product: ${fullTitle}`);
        } else {
          existing.imageUrl = imageUrl;
          existing.lastScrapedAt = new Date();
          await this.productRepo.save(existing);
          this.logger.log(`Updated product: ${fullTitle}`);
        }
      }

      // Update category product count
      category.productCount = works.length;
      await this.categoryRepo.save(category);

    } catch (error) {
      this.logger.error(`Error fetching from OpenLibrary for subject ${subject}:`, error);
    }
  }

  async scrapeProductDetail(productId: string): Promise<void> {
    this.logger.log(`Scraping product detail for ${productId}`);

    const product = await this.productRepo.findOne({ where: { id: +productId } });
    if (!product) {
      this.logger.warn(`Product with id ${productId} not found`);
      return;
    }

    const crawler = new PlaywrightCrawler({
      maxRequestsPerCrawl: 1,
      requestHandlerTimeoutSecs: 60,
      launchContext: {
        launchOptions: {
          headless: true,
        },
      },
      requestHandler: async ({ page, request }) => {
        this.logger.log(`Scraping product detail from ${request.url}`);

        await page.waitForLoadState('networkidle');

        // Extract product detail info
        const description = await page.$eval('.product-description', el => el.textContent?.trim() || '');
        const specs = {}; // Extract specs if available
        const ratingsAvg = parseFloat(await page.$eval('.average-rating', el => el.textContent?.trim() || '0'));
        const reviewsCount = parseInt(await page.$eval('.reviews-count', el => el.textContent?.trim() || '0'));

        // Save or update product detail
        let productDetail = await this.productDetailRepo.findOne({ where: { product: { id: +productId } } });
        if (!productDetail) {
          productDetail = this.productDetailRepo.create({
            product,
            description,
            specs,
            ratingsAvg,
            reviewsCount,
          });
        } else {
          productDetail.description = description;
          productDetail.specs = specs;
          productDetail.ratingsAvg = ratingsAvg;
          productDetail.reviewsCount = reviewsCount;
        }
        await this.productDetailRepo.save(productDetail);

        // Extract reviews
        const reviews = await page.$$eval('.review', elements =>
          elements.map(el => ({
            author: el.querySelector('.review-author')?.textContent?.trim() || '',
            rating: parseFloat(el.querySelector('.review-rating')?.textContent?.trim() || '0'),
            text: el.querySelector('.review-text')?.textContent?.trim() || '',
            createdAt: new Date(),
          }))
        );

        for (const review of reviews) {
          const existingReview = await this.reviewRepo.findOne({
            where: {
              product: { product: { id: +productId } },
              author: review.author,
              text: review.text,
            },
          });
          if (!existingReview) {
            const newReview = this.reviewRepo.create({
              product: productDetail,
              author: review.author,
              rating: review.rating,
              text: review.text,
              createdAt: review.createdAt,
            });
            await this.reviewRepo.save(newReview);
            this.logger.log(`Saved new review by ${review.author}`);
          }
        }
      },
    });

    await crawler.run([product.sourceUrl]);
  }
}
