import { Controller, Get, Param, Query, Post, UseInterceptors } from '@nestjs/common';
import { MockProductService } from './mock-product.service';
import { OpenLibraryService } from '../openlibrary/openlibrary.service';
import { PaginationInterceptor } from '../common/interceptors/pagination.interceptor';

@Controller('products')
export class ProductController {
  private readonly productService: MockProductService;
  private readonly openLibraryService: OpenLibraryService;

  constructor(openLibraryService: OpenLibraryService) {
    this.productService = new MockProductService();
    this.openLibraryService = openLibraryService;
  }

  @Get()
  @UseInterceptors(PaginationInterceptor)
  async findAll(
    @Query('categoryId') categoryId?: string,
    @Query('limit') limit?: string,
    @Query('offset') offset?: string,
    @Query('search') search?: string,
    @Query('minPrice') minPrice?: string,
    @Query('maxPrice') maxPrice?: string,
  ) {
    if (search && !categoryId) {
      // Use Open Library API for search when no category specified
      return this.openLibraryService.searchBooks(search, limit ? +limit : 20, offset ? +offset : 0);
    }
    return this.productService.findAll();
  }

  @Get(':id')
  async findOne(@Param('id') id: string) {
    const allProducts = await this.productService.findAll();
    return allProducts.items.find(p => p.id === +id) || null;
  }

  @Post('scrape/:categoryId')
  async scrapeProducts(@Param('categoryId') categoryId: string) {
    // Scraping disabled in mock mode
    return { message: 'Scraping disabled in mock mode' };
  }
}
