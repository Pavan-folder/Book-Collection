import { Controller, Get, Post, Delete, Param, Query } from '@nestjs/common';
import { FavoritesService } from './favorites.service';

@Controller('favorites')
export class FavoritesController {
  constructor(private readonly favoritesService: FavoritesService) {}

  @Post(':productId')
  async addToFavorites(
    @Param('productId') productId: string,
    @Query('userId') userId: string,
  ) {
    await this.favoritesService.addToFavorites(userId, +productId);
    return { message: 'Added to favorites' };
  }

  @Delete(':productId')
  async removeFromFavorites(
    @Param('productId') productId: string,
    @Query('userId') userId: string,
  ) {
    await this.favoritesService.removeFromFavorites(userId, +productId);
    return { message: 'Removed from favorites' };
  }

  @Get()
  async getFavorites(@Query('userId') userId: string) {
    const favorites = await this.favoritesService.getFavorites(userId);
    return { favorites };
  }

  @Get(':productId')
  async isFavorite(
    @Param('productId') productId: string,
    @Query('userId') userId: string,
  ) {
    const isFavorite = await this.favoritesService.isFavorite(userId, +productId);
    return { isFavorite };
  }
}
