import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Category } from '../entities/category.entity';
import { ScrapingService } from '../scraping/scraping.service';

@Injectable()
export class CategoryService {
  constructor(
    @InjectRepository(Category)
    private categoryRepo: Repository<Category>,
    private scrapingService: ScrapingService,
  ) {}

  async findAll(navigationId?: number): Promise<Category[]> {
    const where = navigationId ? { navigation: { id: navigationId } } : {};
    return this.categoryRepo.find({
      where,
      relations: ['navigation', 'subcategories'],
    });
  }

  async findOne(id: number): Promise<Category | null> {
    return this.categoryRepo.findOne({
      where: { id },
      relations: ['navigation', 'subcategories', 'parent'],
    });
  }

  async scrapeCategories(navigationId: number): Promise<void> {
    await this.scrapingService.scrapeCategories(navigationId);
  }
}
