import { Injectable, Logger } from '@nestjs/common';
import { NotificationChannelStrategy } from './notification-channel.strategy';
import { Notification } from '../entities/notification.entity';
import * as admin from 'firebase-admin';
import { ConfigService } from '@nestjs/config';

@Injectable()
export class PushNotificationStrategy implements NotificationChannelStrategy {
  private readonly logger = new Logger(PushNotificationStrategy.name);
  private firebaseApp: admin.app.App;

  constructor(private readonly configService: ConfigService) {
    const serviceAccountPath = this.configService.get<string>(
      'FIREBASE_SERVICE_ACCOUNT_PATH',
    );

    if (!serviceAccountPath) {
      throw new Error(
        'FIREBASE_SERVICE_ACCOUNT_PATH is not set in environment variables',
      );
    }

    const serviceAccount = require(serviceAccountPath);

    this.firebaseApp = admin.initializeApp({
      credential: admin.credential.cert(require(serviceAccount)),
    });
  }

  async send(notification: Notification): Promise<void> {
    const token = (notification.recipient as any).pushToken;
    if (!token) {
      this.logger.warn(`User ${notification.recipient.uid} has no push token.`);
      throw new Error('Push token not found');
    }

    try {
      await this.firebaseApp.messaging().send({
        token,
        notification: {
          title: 'New Notification',
          body: notification.message,
        },
        data: {
          notificationId: notification.id.toString(),
        },
      });

      this.logger.log(
        `Push notification sent to user ${notification.recipient.uid}`,
      );
    } catch (err) {
      this.logger.error(
        `Failed to send push notification to ${notification.recipient.uid}`,
        err,
      );
      throw err;
    }
  }
}
