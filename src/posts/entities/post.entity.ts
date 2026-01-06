import {
  Collection,
  Entity,
  ManyToOne,
  OneToMany,
  PrimaryKey,
  Property,
} from '@mikro-orm/core';
import { User } from '../../users/entities/user.entity';
import { Comment } from '../../comments/entities/comment.entity';

@Entity({ tableName: 'posts' })
export class Post {
  @PrimaryKey({ type: 'int', primary: true, autoincrement: true })
  pid: number;

  @Property({ type: 'string', nullable: false })
  title!: string;

  @Property({ type: 'text', nullable: false })
  content!: string;

  @OneToMany(() => Comment, (comment) => comment.post, {
    orphanRemoval: true,
  })
  comments = new Collection<Comment>(this);

  @ManyToOne(() => User)
  author!: User;
}
