import {
  IsEnum,
  IsNumber,
  IsNotEmpty,
  ValidateNested,
  IsOptional,
} from 'class-validator';
import { Type } from 'class-transformer';
import { Channel } from '../enums/channel.enum';

class PayloadDto {
  @IsNotEmpty()
  message!: string;

  @IsOptional()
  title?: string;

  @IsOptional()
  metadata?: Record<string, any>;
}

export class CreateNotificationDto {
  @IsEnum(Channel)
  channel!: Channel;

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
