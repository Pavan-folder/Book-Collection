import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, Like } from 'typeorm';
import { Product } from '../entities/product.entity';
import { ScrapingService } from '../scraping/scraping.service';

@Injectable()
export class ProductService {
  constructor(
    @InjectRepository(Product)
    private productRepo: Repository<Product>,
    private scrapingService: ScrapingService,
  ) {}

  async findAll(
    categoryId?: number,
    limit?: number,
    offset?: number,
    search?: string,
    minPrice?: number,
    maxPrice?: number,
  ): Promise<{ products: Product[]; total: number }> {
    const where: any = {};

    if (categoryId) {
      where.category = { id: categoryId };
    }

    if (search) {
      where.title = Like(`%${search}%`);
    }

    if (minPrice !== undefined || maxPrice !== undefined) {
      where.price = {};
      if (minPrice !== undefined) {
        where.price = { ...where.price, $gte: minPrice };
      }
      if (maxPrice !== undefined) {
        where.price = { ...where.price, $lte: maxPrice };
      }
    }

    const [products, total] = await this.productRepo.findAndCount({
      where,
      relations: ['category', 'detail'],
      take: limit || 20,
      skip: offset || 0,
      order: { id: 'DESC' },
    });

    return { products, total };
  }

  async findOne(id: number): Promise<Product | null> {
    return this.productRepo.findOne({
      where: { id },
      relations: ['category', 'detail', 'detail.reviews'],
    });
  }

  async scrapeProducts(categoryId: number): Promise<void> {
    await this.scrapingService.scrapeProducts(categoryId);
  }
}
