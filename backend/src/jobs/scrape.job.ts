import { Processor, WorkerHost } from '@nestjs/bullmq';
import { Injectable, Logger } from '@nestjs/common';
import { Job } from 'bullmq';
import { ScrapingService } from '../scraping/scraping.service';

@Injectable()
@Processor('scraping')
export class ScrapeJobProcessor extends WorkerHost {
  private readonly logger = new Logger(ScrapeJobProcessor.name);

  constructor(private readonly scrapingService: ScrapingService) {
    super();
  }

  async process(job: Job<any>): Promise<any> {
    this.logger.log(`Processing scraping job ${job.id} with data:`, job.data);

    try {
      const { type, data } = job.data;

      switch (type) {
        case 'navigation':
          await this.scrapingService.scrapeNavigation();
          break;
        case 'categories':
          await this.scrapingService.scrapeCategories(data);
          break;
        case 'products':
          await this.scrapingService.scrapeProducts(data);
          break;
        default:
          throw new Error(`Unknown scraping job type: ${type}`);
      }

      this.logger.log(`Scraping job ${job.id} completed successfully`);
      return { success: true, jobId: job.id };
    } catch (error) {
      this.logger.error(`Scraping job ${job.id} failed:`, error.message);
      throw error;
    }
  }
}
