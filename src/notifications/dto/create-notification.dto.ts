import { IsEnum, IsNotEmpty, IsNumber, IsString } from 'class-validator';
import { NotificationChannel } from '../enums/channel.enum';

export class CreateNotificationDto {
  @IsNumber()
  @IsNotEmpty()
  recipientId: number;

  @IsString()
  @IsNotEmpty()
  message: string;

  @IsEnum(NotificationChannel)
  channel: NotificationChannel;
}
