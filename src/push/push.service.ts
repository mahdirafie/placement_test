// import { Inject, Injectable, Logger } from '@nestjs/common';
// import { Messaging } from 'firebase-admin/messaging';

// @Injectable()
// export class PushService {
//   private readonly logger = new Logger(PushService.name);

//   constructor(@Inject('FCM') private readonly messaging: Messaging) {}

  //   async sendPush(token: string, title: string, body: string) {
  //     if (!token) return;

  //     try {
  //       await this.messaging.send({
  //         token,
  //         notification: { title, body },
  //       });
  //     } catch (err) {
  //       this.logger.error('Push failed', err);
  //     }
  //   }

// }
