import {
  IsEnum,
  IsNumber,
  IsNotEmpty,
  ValidateNested,
  IsOptional,
} from 'class-validator';
import { Type } from 'class-transformer';
import { NotificationChannel } from '../enums/channel.enum';

class PayloadDto {
  @IsNotEmpty()
  message!: string;

  @IsOptional()
  title?: string;

  @IsOptional()
  metadata?: Record<string, any>;
}

export class CreateNotificationDto {
  @IsEnum(NotificationChannel)
  channel!: NotificationChannel;

  @IsNumber()
  @IsNotEmpty()
  recipient!: number;

  @IsNumber()
  @IsOptional()
  sender?: number;

  @ValidateNested()
  @Type(() => PayloadDto)
  payload!: PayloadDto;
}
