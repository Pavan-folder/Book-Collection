import { Entity, PrimaryGeneratedColumn, Column, Index, OneToMany } from 'typeorm';
import { Category } from './category.entity';

@Entity()
export class Navigation {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  title: string;

  @Index({ unique: true })
  @Column()
  slug: string;

  @Column({ type: 'datetime', nullable: true })
  lastScrapedAt: Date;

  @OneToMany(() => Category, (category) => category.navigation)
  categories: Category[];
}
