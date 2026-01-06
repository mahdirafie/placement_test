import { Injectable, NotFoundException } from '@nestjs/common';
import {
  EntityManager,
  EntityRepository,
  RequiredEntityData,
} from '@mikro-orm/core';
import { InjectRepository } from '@mikro-orm/nestjs';

import { Notification } from './entities/notification.entity';
import { NotificationStatus } from './enums/status.enum';
import { CreateNotificationDto } from './dto/create-notification.dto';
import { UsersService } from '../users/users.service';
import { NotificationStrategyFactory } from './channels/notification-strategy.factory';

@Injectable()
export class NotificationService {
  constructor(
    @InjectRepository(Notification)
    private notificationRepository: EntityRepository<Notification>,
    private em: EntityManager,
    private userService: UsersService,
    private readonly strategyFactory: NotificationStrategyFactory,
  ) {}

  async createNotification(dto: CreateNotificationDto) {
    const user = await this.userService.findOne(dto.recipientId);

    const notif = this.notificationRepository.create({
      recipient: user,
      message: dto.message,
      channel: dto.channel,
      isRead: false,
      status: NotificationStatus.PENDING,
    }as RequiredEntityData<Notification>);

    this.em.persist(notif);
    await this.em.flush();

    try {
      const strategy = this.strategyFactory.getStrategy(user.preferredChannel);
      await strategy.send(notif);
      notif.status = NotificationStatus.SENT;
    } catch (error) {
      notif.status = NotificationStatus.FAILED;
    }

    await this.em.flush();

    return notif;
  }

  async deleteNotification(id: number) {
    const deleteCounts = await this.notificationRepository.nativeDelete({
      id: id,
    });
    if (!deleteCounts) throw new NotFoundException('Notification Not Found!');

    return { message: 'notification deleted successfully!' };
  }

  async markAsRead(id: number, recipientId: number) {
    const recipient = await this.userService.findOne(recipientId);
    const notif = await this.notificationRepository.findOne({
      id: id,
      recipient: recipient,
    });
    if (!notif) throw new NotFoundException('Notification Not Found!');

    notif.isRead = true;

    await this.em.flush();

    return { message: 'notification is read!' };
  }

  async markAllAsRead(recipientId: number) {
    const recipient = await this.userService.findOne(recipientId);
    const notifs = await this.notificationRepository.findAll({
      where: { recipient: recipient },
    });

    notifs.map((notif, index) => {
      notif.isRead = true;
    });

    await this.em.flush();

    return { message: 'All Notifications Is Read Now!' };
  }

  async getAllNotifs(recipientId: number) {
    const recipient = await this.userService.findOne(recipientId);
    const notifs = await this.notificationRepository.findAll({
      where: {
        recipient: recipient,
        isRead: false,
      },
    });

    return {
      message: 'successfully got the unread notifs!',
      notifications: notifs,
    };
  }
}
