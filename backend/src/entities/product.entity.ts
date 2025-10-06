import { Entity, PrimaryGeneratedColumn, Column, Index, OneToOne, JoinColumn, ManyToOne } from 'typeorm';
import { ProductDetail } from './product-detail.entity';
import { Category } from './category.entity';

@Entity()
export class Product {
  @PrimaryGeneratedColumn()
  id: number;

  @ManyToOne(() => Category, (category) => category.products, { nullable: true })
  category: Category;

  @Index()
  @Column()
  sourceId: string;

  @Column()
  title: string;

  @Column({ type: 'decimal', precision: 10, scale: 2 })
  price: number;

  @Column({ nullable: true })
  currency: string;

  @Column({ nullable: true })
  imageUrl: string;

  @Index({ unique: true })
  @Column()
  sourceUrl: string;

  @Column({ type: 'datetime', nullable: true })
  lastScrapedAt: Date;

  @OneToOne(() => ProductDetail, (detail) => detail.product, { cascade: true })
  @JoinColumn()
  detail: ProductDetail;
}
