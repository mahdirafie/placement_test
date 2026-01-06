import {
  Cascade,
  Collection,
  Entity,
  OneToMany,
  PrimaryKey,
  Property,
} from '@mikro-orm/core';
import { Notification } from '../../notifications/entities/notification.entity';
import { Post } from '../../posts/entities/post.entity';
import { NotificationChannel } from '../../notifications/enums/channel.enum';
import { Comment } from '../../comments/entities/comment.entity';

@Entity({ tableName: 'users' })
export class User {
  @PrimaryKey({ type: 'int', primary: true, autoincrement: true })
  uid?: number;

  @Property({ nullable: false })
  fullName!: string;

  @Property({ nullable: false, unique: true })
  phoneNumber!: string;

  @Property({ nullable: false, hidden: true })
  password!: string;

  @OneToMany(() => Notification, (notification) => notification.recipient, {
    orphanRemoval: true,
  })
  receivedNotifications = new Collection<Notification>(this);

  @OneToMany(() => Post, (post) => post.author, { orphanRemoval: true })
  writtenPosts = new Collection<Post>(this);

  @OneToMany(() => Comment, (comment) => comment.sender, {
    orphanRemoval: true,
  })
  comments = new Collection<Comment>(this);

  @Property({
    type: 'enum',
    default: NotificationChannel.IN_APP,
    onCreate: () => NotificationChannel.IN_APP,
  })
  preferredChannel: NotificationChannel;

  @Property({ nullable: true })
  pushToken?: string;
}
