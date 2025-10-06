import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, Index } from 'typeorm';
import { ProductDetail } from './product-detail.entity';

@Entity()
export class Review {
  @PrimaryGeneratedColumn()
  id: number;

  @ManyToOne(() => ProductDetail, (detail) => detail.reviews, { onDelete: 'CASCADE' })
  product: ProductDetail;

  @Column()
  author: string;

  @Column({ type: 'decimal', precision: 2, scale: 1 })
  rating: number;

  @Column({ type: 'text' })
  text: string;

  @Column({ type: 'datetime' })
  createdAt: Date;
}
