import { Controller, Get, Param, Query, Post } from '@nestjs/common';
import { CategoryService } from './category.service';

@Controller('categories')
export class CategoryController {
  constructor(private readonly categoryService: CategoryService) {}

  @Get()
  async findAll(@Query('navigationId') navigationId?: string) {
    return this.categoryService.findAll(navigationId ? +navigationId : undefined);
  }

  @Get(':id')
  async findOne(@Param('id') id: string) {
    return this.categoryService.findOne(+id);
  }

  @Post(':id/scrape')
  async scrapeCategories(@Param('id') id: string) {
    return this.categoryService.scrapeCategories(+id);
  }
}
