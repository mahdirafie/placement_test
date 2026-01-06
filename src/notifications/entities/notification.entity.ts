import { Entity, PrimaryKey, Property, Enum, ManyToOne } from '@mikro-orm/core';
import { Channel } from '../enums/channel.enum';
import { Status } from '../enums/status.enum';
import { User } from '../../users/entities/user.entity';

@Entity({ tableName: 'notifications' })
export class Notification {
  @PrimaryKey({
    type: 'int',
    autoincrement: true,
    primary: true,
  })
  id!: number;

  @Enum(() => Channel)
  channel!: Channel;

  @ManyToOne(() => User)
  recipient!: User;

  @ManyToOne(() => User)
  sender!: User;

  @Property({ type: 'jsonb' })
  payload!: {
    message: string;
    title?: string;
    metadata?: Record<string, any>;
  };

  @Enum(() => Status)
  status: Status = Status.PENDING;

  @Property({ nullable: true })
  errorMessage?: string;

  @Property()
  createdAt!: Date;

  @Property({ nullable: true })
  sentAt?: Date;
}
