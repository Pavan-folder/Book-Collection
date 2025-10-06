import { DataSource } from 'typeorm';
import { Navigation } from './entities/navigation.entity';
import { Category } from './entities/category.entity';
import { Product } from './entities/product.entity';
import { ProductDetail } from './entities/product-detail.entity';
import { Review } from './entities/review.entity';
import { ScrapeJob } from './entities/scrape-job.entity';
import { ViewHistory } from './entities/view-history.entity';

const dataSource = new DataSource({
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
});

async function seed() {
  await dataSource.initialize();

  // Clear existing data
  await dataSource.getRepository(ViewHistory).clear();
  await dataSource.getRepository(ScrapeJob).clear();
  await dataSource.getRepository(Review).clear();
  await dataSource.getRepository(ProductDetail).clear();
  await dataSource.getRepository(Product).clear();
  await dataSource.getRepository(Category).clear();
  await dataSource.getRepository(Navigation).clear();

  // Seed navigation
  const navigationRepo = dataSource.getRepository(Navigation);
  const nav = navigationRepo.create({
    title: 'AI Book Explorer',
    slug: 'ai-book-explorer',
  });
  await navigationRepo.save(nav);

  // Seed categories
  const categoryRepo = dataSource.getRepository(Category);
  const categories = [
    { title: 'Fiction', slug: 'fiction' },
    { title: 'Non-fiction', slug: 'non-fiction' },
    { title: 'Science', slug: 'science' },
  ];
  for (const cat of categories) {
    const category = categoryRepo.create(cat);
    await categoryRepo.save(category);
  }

  // Seed products - add sample products to show on frontend
  const productRepo = dataSource.getRepository(Product);
  const products = [
    {
      sourceId: 'gatsby-001',
      sourceUrl: 'https://example.com/the-great-gatsby',
      title: 'The Great Gatsby',
      slug: 'the-great-gatsby',
      category: (await categoryRepo.findOneBy({ slug: 'fiction' })) || undefined,
      description: 'A classic novel by F. Scott Fitzgerald.',
      price: 10.99,
    },
    {
      sourceId: 'history-001',
      sourceUrl: 'https://example.com/a-brief-history-of-time',
      title: 'A Brief History of Time',
      slug: 'a-brief-history-of-time',
      category: (await categoryRepo.findOneBy({ slug: 'science' })) || undefined,
      description: 'A popular science book by Stephen Hawking.',
      price: 15.99,
    },
  ];
  for (const prod of products) {
    const product = productRepo.create(prod);
    await productRepo.save(product);
  }

  await dataSource.destroy();
}

seed().catch((error) => {
  console.error('Error seeding data:', error);
  process.exit(1);
});
