import { IsEnum } from "class-validator";
import { NotificationChannel } from "../../notifications/enums/channel.enum";

export class ChangeUserPreferredNotificationChannelDto {
    @IsEnum(NotificationChannel)
    channel: NotificationChannel
}