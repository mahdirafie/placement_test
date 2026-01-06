import { Injectable } from '@nestjs/common';
import { NotificationChannelStrategy } from './notification-channel.strategy';
import { Notification } from '../entities/notification.entity';
import { NotificationsGateway } from '../gateways/notifications.gateway';

@Injectable()
export class InAppNotificationStrategy implements NotificationChannelStrategy {
  constructor(private gateway: NotificationsGateway) {}

  async send(notification: Notification): Promise<void> {
    this.gateway.sendNotification(
      notification.recipient.uid!,
      notification.message,
    );
  }
}
