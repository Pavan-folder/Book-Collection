import { Entity, PrimaryColumn, Column, OneToOne, OneToMany } from 'typeorm';
import { Product } from './product.entity';
import { Review } from './review.entity';

@Entity()
export class ProductDetail {
  @PrimaryColumn()
  productId: number;

  @OneToOne(() => Product, (product) => product.detail, { onDelete: 'CASCADE' })
  product: Product;

  @Column({ type: 'text', nullable: true })
  description: string;

  @Column({ type: 'json', nullable: true })
  specs: object;

  @Column({ type: 'decimal', precision: 3, scale: 1, nullable: true })
  ratingsAvg: number;

  @Column({ default: 0 })
  reviewsCount: number;

  @OneToMany(() => Review, (review) => review.product)
  reviews: Review[];
}
