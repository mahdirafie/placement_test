import { Processor, WorkerHost } from '@nestjs/bullmq';
import { Job } from 'bullmq';
import axios from 'axios';
import { Injectable, Logger } from '@nestjs/common';
import { NotificationChannel } from '../enums/channel.enum';
import { ConfigService } from '@nestjs/config';

@Injectable()
@Processor('smsQueue')
export class SmsProcessor extends WorkerHost {
  private logger = new Logger(SmsProcessor.name);

  constructor(private configService: ConfigService) {
    super();
  }

  async process(job: Job<any, any, string>) {
    const { phone, message } = job.data;

    const smsConfig = {
      username: this.configService.get<string>('SMS_USERNAME', 'mahdi'),
      password: this.configService.get<string>('SMS_PASSWORD', 'mahdi@11'),
      baseUrl: this.configService.get<string>('SMS_BASEURL', 'hello'),
    };

    try {
      const formData = new URLSearchParams();
      formData.append('UserName', smsConfig.username);
      formData.append('Password', smsConfig.password);
      formData.append('Mobile', phone);
      formData.append('Message', message);

      const response = await axios.post(
        smsConfig.baseUrl,
        formData.toString(),
        {
          headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        },
      );

      this.logger.log(`SMS sent to ${phone}: ${response.data}`);
      return response.data;
    } catch (error) {
      this.logger.error(`Failed to send SMS to ${phone}`, error);
      throw error;
    }
  }
}
