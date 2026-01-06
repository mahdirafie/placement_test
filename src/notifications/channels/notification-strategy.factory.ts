import { Injectable } from '@nestjs/common';
import { NotificationChannel } from '../enums/channel.enum';
import { NotificationChannelStrategy } from './notification-channel.strategy';
import { InAppNotificationStrategy } from './in-app-notification.strategy';
import { SmsNotificationStrategy } from './sms-notificatoin.strategy';
import { PushNotificationStrategy } from './push-notification.strategy';

@Injectable()
export class NotificationStrategyFactory {
  constructor(
    private readonly inAppStrategy: InAppNotificationStrategy,
    private readonly smsStrategy: SmsNotificationStrategy,
    // private readonly pushStrategy: PushNotificationStrategy
  ) {}

  getStrategy(channel: NotificationChannel): NotificationChannelStrategy {
    switch (channel) {
      case NotificationChannel.IN_APP:
        return this.inAppStrategy;
      case NotificationChannel.SMS:
        return this.smsStrategy;
      // case NotificationChannel.PUSH:
      //   return this.pushStrategy;
      default:
        throw new Error('Unsupported notification channel');
    }
  }
}
