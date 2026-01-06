import { Controller, Post, Body, Get, Param, HttpCode, HttpStatus } from '@nestjs/common';
import { CreateNotificationDto } from './dto/create-notification.dto';
import { NotificationService } from './notifications.service';

@Controller('notifications')
export class NotificationController {
  constructor(private readonly notificationService: NotificationService) {}

  @Post()
  @HttpCode(HttpStatus.CREATED)
  async create(@Body() createNotificationDto: CreateNotificationDto) {
   return "HI FROM THE CONTROLLER OF NOTIFICATION IN THE CREATE FUNCTION!";
  }

  @Get()
  async findAll() {
    return "HI FROM THE CONTROLLER OF NOTIFICATION IN THE FINDALL FUNCTION!";
  }

  @Get('stats/overview')
  async getStats() {
    return "HI FROM THE CONTROLLER OF NOTIFICATION IN THE STATS OVERVIEW FUNCTION!";
  }

  @Get(':id')
  async findOne(@Param('id') id: string) {
    return "HI FROM THE CONTROLLER OF NOTIFICATION IN THE FINEONE FUNCTION!";
  }
}