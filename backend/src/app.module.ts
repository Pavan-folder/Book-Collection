import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { CacheModule } from '@nestjs/cache-manager';
import { BullModule } from '@nestjs/bullmq';
import { ThrottlerModule } from '@nestjs/throttler';
import { APP_GUARD } from '@nestjs/core';
import { CustomThrottlerGuard } from './common/guards/throttle.guard';
import { SwaggerModule, DocumentBuilder } from '@nestjs/swagger';
import { WinstonModule } from 'nest-winston';
import * as winston from 'winston';

import databaseConfig from './config/database.config';
import redisConfig from './config/redis.config';
import bullConfig from './config/bull.config';

import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ScrapingModule } from './scraping/scraping.module';
import { NavigationModule } from './navigation/navigation.module';
import { CategoryModule } from './category/category.module';
import { ProductModule } from './product/product.module';
import { FavoritesModule } from './favorites/favorites.module';

import { Navigation } from './entities/navigation.entity';
import { Category } from './entities/category.entity';
import { Product } from './entities/product.entity';
import { ProductDetail } from './entities/product-detail.entity';
import { Review } from './entities/review.entity';
import { ScrapeJob } from './entities/scrape-job.entity';
import { ViewHistory } from './entities/view-history.entity';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      load: [databaseConfig, redisConfig, bullConfig],
    }),
    // CacheModule.registerAsync({
    //   imports: [ConfigModule],
    //   useFactory: async (configService: ConfigService) => ({
    //     store: require('cache-manager-redis-yet'),
    //     host: configService.get('redis.host'),
    //     port: configService.get('redis.port'),
    //     auth_pass: configService.get('redis.password'),
    //     db: configService.get('redis.db'),
    //     ttl: configService.get('redis.ttl'),
    //   }),
    //   inject: [ConfigService],
    //   isGlobal: true,
    // }),
    // BullModule.forRootAsync({
    //   imports: [ConfigModule],
    //   useFactory: async (configService: ConfigService) => ({
    //     connection: {
    //       host: configService.get('bull.redis.host'),
    //       port: configService.get('bull.redis.port'),
    //       password: configService.get('bull.redis.password'),
    //       db: configService.get('bull.redis.db'),
    //     },
    //     defaultJobOptions: configService.get('bull.defaultJobOptions'),
    //   }),
    //   inject: [ConfigService],
    // }),
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      useFactory: async (configService: ConfigService) => ({
        type: 'sqlite',
        database: 'backend/database.sqlite',
        entities: [
          Navigation,
          Category,
          Product,
          ProductDetail,
          Review,
          ScrapeJob,
          ViewHistory,
        ],
        synchronize: true,
        logging: false,
      }),
      inject: [ConfigService],
    }),
    ScrapingModule,
    NavigationModule,
    CategoryModule,
    ProductModule,
    FavoritesModule,
    ThrottlerModule.forRoot([
      {
        ttl: 60000, // 60 seconds in ms
        limit: 20,
      },
    ]),
    WinstonModule.forRoot({
      transports: [
        new winston.transports.Console({
          format: winston.format.combine(
            winston.format.timestamp(),
            winston.format.colorize(),
            winston.format.printf(({ timestamp, level, message }) => {
              return `${timestamp} [${level}]: ${message}`;
            }),
          ),
        }),
      ],
    }),
  ],
  controllers: [AppController],
  providers: [
    AppService,
    {
      provide: APP_GUARD,
      useClass: CustomThrottlerGuard,
    },
  ],
})
export class AppModule {}
