import { Injectable } from '@nestjs/common';
import { Product } from '../entities/product.entity';
import { Category } from '../entities/category.entity';
import { ProductDetail } from '../entities/product-detail.entity';
import { Navigation } from '../entities/navigation.entity';

@Injectable()
export class MockProductService {
  async findAll(): Promise<{ items: Product[]; total: number }> {
    const sampleCategory: Category = {
      id: 1,
      title: 'Fiction',
      slug: 'fiction',
      productCount: 2,
      lastScrapedAt: new Date(),
      navigation: {} as Navigation,
      parentId: 0,
      parent: undefined as unknown as Category,
      subcategories: [],
      products: [],
    };
    sampleCategory.parent = sampleCategory;

    const sampleProducts: Product[] = [
      {
        id: 1,
        sourceId: 'book1',
        title: 'The Great Gatsby',
        price: 10.99,
        currency: 'USD',
        imageUrl: 'https://example.com/gatsby.jpg',
        sourceUrl: 'https://example.com/gatsby',
        lastScrapedAt: new Date(),
        category: sampleCategory,
        detail: null as unknown as ProductDetail,
      },
      {
        id: 2,
        sourceId: 'book2',
        title: '1984',
        price: 8.99,
        currency: 'USD',
        imageUrl: 'https://example.com/1984.jpg',
        sourceUrl: 'https://example.com/1984',
        lastScrapedAt: new Date(),
        category: sampleCategory,
        detail: null as unknown as ProductDetail,
      },
    ];

    const sampleDetail1: ProductDetail = {
      productId: 1,
      product: sampleProducts[0],
      description: 'A classic novel by F. Scott Fitzgerald.',
      specs: {},
      ratingsAvg: 4.7,
      reviewsCount: 1200,
      reviews: [],
    };

    const sampleDetail2: ProductDetail = {
      productId: 2,
      product: sampleProducts[1],
      description: 'A dystopian novel by George Orwell.',
      specs: {},
      ratingsAvg: 4.8,
      reviewsCount: 1500,
      reviews: [],
    };

    sampleProducts[0].detail = sampleDetail1;
    sampleProducts[1].detail = sampleDetail2;

    sampleCategory.products = sampleProducts;

    return { items: sampleProducts, total: sampleProducts.length };
  }
}
