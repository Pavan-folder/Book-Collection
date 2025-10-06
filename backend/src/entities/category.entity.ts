      import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, OneToMany, Index } from 'typeorm';
import { Navigation } from './navigation.entity';
import { Product } from './product.entity';

@Entity()
export class Category {
  @PrimaryGeneratedColumn()
  id: number;

  @ManyToOne(() => Navigation, (navigation) => navigation.categories, { onDelete: 'CASCADE' })
  navigation: Navigation;

  @Column({ nullable: true })
  parentId: number;

  @ManyToOne(() => Category, (category) => category.subcategories, { nullable: true })
  parent: Category;

  @OneToMany(() => Category, (category) => category.parent)
  subcategories: Category[];

  @OneToMany(() => Product, (product) => product.category)
  products: Product[];

  @Column()
  title: string;

  @Index({ unique: true })
  @Column()
  slug: string;

  @Column({ default: 0 })
  productCount: number;

  @Column({ type: 'datetime', nullable: true })
  lastScrapedAt: Date;
}
