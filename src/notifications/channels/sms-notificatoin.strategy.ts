import { Injectable } from '@nestjs/common';
import { InjectQueue } from '@nestjs/bullmq';
import { Queue } from 'bullmq';
import { NotificationChannelStrategy } from './notification-channel.strategy';
import { Notification } from '../entities/notification.entity';

@Injectable()
export class SmsNotificationStrategy implements NotificationChannelStrategy {
  constructor(
    @InjectQueue('smsQueue')
    private readonly smsQueue: Queue,
  ) {}

  async send(notification: Notification): Promise<void> {
    await this.smsQueue.add('sendSMS', {
      phone: notification.recipient.phoneNumber,
      message: notification.message,
    });
  }
}
