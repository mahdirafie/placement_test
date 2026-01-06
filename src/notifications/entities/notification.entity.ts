import { Entity, ManyToOne, PrimaryKey, Property } from '@mikro-orm/core';
import { User } from '../../users/entities/user.entity';
import { NotificationChannel } from '../enums/channel.enum';

@Entity({ tableName: 'notifications' })
export class Notification {
  @PrimaryKey()
  id!: number;

  @ManyToOne(() => User)
  recipient!: User;

  @Property({ type: 'text' })
  message!: string;

  @Property({ type: 'enum', onCreate: () => NotificationChannel.IN_APP })
  channel!: NotificationChannel;

  @Property({ default: false })
  isRead!: boolean;

  @Property({ type: 'datetime' })
  createdAt: Date = new Date();
}
