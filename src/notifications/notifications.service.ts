import { Injectable, Logger, NotFoundException } from '@nestjs/common';
import { EntityManager, EntityRepository } from '@mikro-orm/core';
import { InjectRepository } from '@mikro-orm/nestjs';

import { Notification } from './entities/notification.entity';
import { Channel } from './enums/channel.enum';
import { Status } from './enums/status.enum';
import { CreateNotificationDto } from './dto/create-notification.dto';

@Injectable()
export class NotificationService {
  private readonly logger = new Logger(NotificationService.name);

  constructor(
    @InjectRepository(Notification)
    private readonly notificationRepository: EntityRepository<Notification>,
    private readonly em: EntityManager,
  ) {}

  async create(dto: CreateNotificationDto): Promise<string> {
    return "HI from the Create function in the service file of notification!";
  }

  async findById(id: string): Promise<string> {
    return "HI from the findById function in the service file of notification!";
  }

  async updateStatus(
    id: string,
    status: Status,
    errorMessage?: string,
  ): Promise<string> {
    return "HI from the updateStatus function in the service file of notification!";
  }
}
