import { Entity, ManyToOne, PrimaryKey, Property } from '@mikro-orm/core';
import { User } from '../../users/entities/user.entity';
import { NotificationChannel } from '../enums/channel.enum';
import { NotificationStatus } from '../enums/status.enum';

@Entity({ tableName: 'notifications' })
export class Notification {
  @PrimaryKey({ type: 'int', primary: true, autoincrement: true })
  id!: number;

  @ManyToOne(() => User)
  recipient!: User;

  @Property({ type: 'text' })
  message!: string;

  @Property({ type: 'enum'})
  channel!: NotificationChannel;

  @Property({ default: false })
  isRead!: boolean;

  @Property({ type: 'datetime', onCreate: () => new Date() })
  createdAt: Date = new Date();

  @Property({type: 'string', default: NotificationStatus.PENDING})
  status!: NotificationStatus;
}
