import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { ViewHistory } from '../entities/view-history.entity';

@Injectable()
export class FavoritesService {
  constructor(
    @InjectRepository(ViewHistory)
    private viewHistoryRepo: Repository<ViewHistory>,
  ) {}

  async addToFavorites(userId: string, productId: number): Promise<void> {
    const existing = await this.viewHistoryRepo.findOne({
      where: { userId },
    });

    if (existing) {
      // Update existing record
      const pathJson = existing.pathJson as any;
      if (!pathJson.favorites) pathJson.favorites = [];
      if (!pathJson.favorites.includes(productId.toString())) {
        pathJson.favorites.push(productId.toString());
        await this.viewHistoryRepo.save(existing);
      }
    } else {
      // Create new record
      await this.viewHistoryRepo.save({
        userId,
        pathJson: { favorites: [productId.toString()] },
      });
    }
  }

  async removeFromFavorites(userId: string, productId: number): Promise<void> {
    const record = await this.viewHistoryRepo.findOne({
      where: { userId },
    });

    if (record) {
      const pathJson = record.pathJson as any;
      if (pathJson.favorites) {
        pathJson.favorites = pathJson.favorites.filter((id: string) => id !== productId.toString());
        await this.viewHistoryRepo.save(record);
      }
    }
  }

  async getFavorites(userId: string): Promise<number[]> {
    const record = await this.viewHistoryRepo.findOne({
      where: { userId },
    });

    if (record && (record.pathJson as any).favorites) {
      return (record.pathJson as any).favorites.map((id: string) => parseInt(id));
    }

    return [];
  }

  async isFavorite(userId: string, productId: number): Promise<boolean> {
    const favorites = await this.getFavorites(userId);
    return favorites.includes(productId);
  }
}
