import { Module } from '@nestjs/common';
import { MikroOrmModule } from '@mikro-orm/nestjs';
import { Notification } from './entities/notification.entity';
import { NotificationController } from './notifications.controller';
import { NotificationService } from './notifications.service';
import { UsersModule } from '../users/users.module';
import { NotificationsGateway } from './gateways/notifications.gateway';
import { BullModule } from '@nestjs/bullmq';
import { SmsProcessor } from './queues/notification.processor';
import { InAppNotificationStrategy } from './channels/in-app-notification.strategy';
import { SmsNotificationStrategy } from './channels/sms-notificatoin.strategy';
import { NotificationStrategyFactory } from './channels/notification-strategy.factory';
import { PushNotificationStrategy } from './channels/push-notification.strategy';
// import { PushModule } from '../push/push.module';

@Module({
  imports: [
    MikroOrmModule.forFeature([Notification]),
    UsersModule,
    BullModule.forRoot({
      connection: {
        host: 'localhost',
        port: 6379,
      },
    }),
    BullModule.registerQueue({
      name: 'smsQueue',
      connection: { host: 'localhost', port: 6379 },
    }),
    // PushModule
  ],
  controllers: [NotificationController],
  providers: [
    NotificationService,
    NotificationsGateway,
    SmsProcessor,
    InAppNotificationStrategy,
    SmsNotificationStrategy,
    // PushNotificationStrategy,
    NotificationStrategyFactory,
  ],
  exports: [NotificationService],
})
export class NotificationModule {}
