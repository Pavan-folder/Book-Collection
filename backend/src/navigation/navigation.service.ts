import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Navigation } from '../entities/navigation.entity';
import { ScrapingService } from '../scraping/scraping.service';

@Injectable()
export class NavigationService {
  constructor(
    @InjectRepository(Navigation)
    private navigationRepo: Repository<Navigation>,
    private scrapingService: ScrapingService,
  ) {}

  async findAll(): Promise<Navigation[]> {
    return this.navigationRepo.find({ relations: ['categories'] });
  }

  async findOne(id: number): Promise<Navigation | null> {
    return this.navigationRepo.findOne({
      where: { id },
      relations: ['categories'],
    });
  }

  async scrapeNavigation(id: number): Promise<void> {
    try {
      // Use id if needed, currently scraping all navigation
      if (id === 0) {
        await this.scrapingService.scrapeNavigation();
      } else {
        // If id is provided, could implement targeted scraping if needed
        await this.scrapingService.scrapeNavigation();
      }
    } catch (error) {
      // Log error and rethrow or handle accordingly
      console.error('Error in scrapeNavigation:', error);
      throw error;
    }
  }
}
