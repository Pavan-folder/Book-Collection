import { Entity, PrimaryGeneratedColumn, Column, Index } from 'typeorm';

@Entity()
export class ViewHistory {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ nullable: true })
  userId: string; // optional for anonymous users

  @Column({ nullable: true })
  sessionId: string;

  @Column({ type: 'json' })
  pathJson: object; // e.g., { navigation: 'books', category: 'fiction', product: '123' }

  @Column({ type: 'datetime', default: () => 'CURRENT_TIMESTAMP' })
  createdAt: Date;
}
