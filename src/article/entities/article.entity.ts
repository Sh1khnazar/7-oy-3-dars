import { Column, Entity, ManyToOne, PrimaryGeneratedColumn } from 'typeorm';
import { User } from '../../auth/entities/auth.entity';

@Entity('articles')
export class Article {
  @PrimaryGeneratedColumn()
  declare id: number;

  @Column()
  declare title: string;

  @Column()
  declare content: string;

  @ManyToOne(() => User, (user) => user.articles, { onDelete: 'CASCADE' })
  declare user: User;
}
