import {
  Controller,
  Post,
  Body,
  Get,
  Param,
  HttpCode,
  HttpStatus,
  ValidationPipe,
  Delete,
  Patch,
  UseGuards,
  Request,
} from '@nestjs/common';
import { CreateNotificationDto } from './dto/create-notification.dto';
import { NotificationService } from './notifications.service';
import { AuthGuard } from '@nestjs/passport';

@Controller('notifications')
export class NotificationController {
  constructor(private readonly notificationService: NotificationService) {}

  @Post()
  createNotification(@Body(ValidationPipe) dto: CreateNotificationDto) {
    return this.notificationService.createNotification(dto);
  }

  @Delete(':id')
  deleteNotification(@Param('id') id: string) {
    return this.notificationService.deleteNotification(+id);
  }

  @UseGuards(AuthGuard('myjwt'))
  @Patch('read/:id')
  markAsRead(@Param('id') id: string, @Request() req: any) {
    return this.notificationService.markAsRead(+id, req.user.uid);
  }

  @UseGuards(AuthGuard('myjwt'))
  @Patch('read-all')
  markAllAsRead(@Request() req: any) {
    return this.notificationService.markAllAsRead(req.user.uid);
  }

  @UseGuards(AuthGuard('myjwt'))
  @Get()
  getAllNotifs(@Request() req: any) {
    return this.notificationService.getAllNotifs(req.user.uid);
  }
}
