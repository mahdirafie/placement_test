import { Entity, ManyToOne, PrimaryKey, Property } from '@mikro-orm/core';
import { User } from '../../users/entities/user.entity';
import { Post } from '../../posts/entities/post.entity';

@Entity({ tableName: 'comments' })
export class Comment {
  @PrimaryKey({ type: 'int', primary: true, autoincrement: true })
  cid: number;

  @ManyToOne(() => User)
  sender!: User;

  @ManyToOne(() => Post)
  post!: Post;

  @Property({ type: 'text', nullable: false })
  content!: string;

  @Property({ type: 'datetime', onCreate: () => new Date() })
  createdAt!: Date;
}
