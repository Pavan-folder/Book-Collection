import { registerAs } from '@nestjs/config';

export default registerAs('database', () => ({
  type: 'sqlite' as const,
  database: process.env.DB_NAME || 'product_explorer.db',
  entities: ['dist/**/*.entity{.ts,.js}'],
  synchronize: process.env.NODE_ENV !== 'production', // Disable in production
  logging: process.env.NODE_ENV === 'development',
}));
