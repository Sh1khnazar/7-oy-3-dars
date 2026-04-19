import { Column, Entity, OneToMany, PrimaryGeneratedColumn } from 'typeorm';
import { Article } from '../../article/entities/article.entity';

@Entity('users')
export class User {
  @PrimaryGeneratedColumn()
  declare id: number;

  @Column({ unique: true })
  declare email: string;

  @Column()
  declare password: string;

  @Column({ nullable: true })
  declare username: string;

  @Column({ type: 'varchar', nullable: true, default: null })
  declare otp: string | null;

  @Column({ default: false })
  declare isActive: boolean;

  @OneToMany(() => Article, (article) => article.user)
  declare articles: Article[];
}
