import { Controller, Get, Post, Param, Body } from '@nestjs/common';
import { NavigationService } from './navigation.service';
import { CreateNavigationDto } from './dto/create-navigation.dto';

@Controller('navigation')
export class NavigationController {
  constructor(private readonly navigationService: NavigationService) {}

  @Get()
  async findAll() {
    return this.navigationService.findAll();
  }

  @Get(':id')
  async findOne(@Param('id') id: string) {
    return this.navigationService.findOne(+id);
  }

  @Post(':id/scrape')
  async scrapeNavigation(@Param('id') id: string) {
    return this.navigationService.scrapeNavigation(+id);
  }
}
