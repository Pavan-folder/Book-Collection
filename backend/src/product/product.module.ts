import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ProductController } from './product.controller';
import { ProductService } from './product.service';
import { Product } from '../entities/product.entity';
import { ScrapingModule } from '../scraping/scraping.module';
import { OpenLibraryModule } from '../openlibrary/openlibrary.module';

@Module({
  imports: [
    TypeOrmModule.forFeature([Product]),
    ScrapingModule,
    OpenLibraryModule,
  ],
  controllers: [ProductController],
  providers: [ProductService],
})
export class ProductModule {}
