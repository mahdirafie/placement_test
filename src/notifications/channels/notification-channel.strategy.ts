import { Notification } from '../entities/notification.entity';

export interface NotificationChannelStrategy {
  send(notification: Notification): Promise<void>;
}
