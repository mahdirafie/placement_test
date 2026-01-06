import {
  WebSocketGateway,
  WebSocketServer,
  OnGatewayConnection,
} from '@nestjs/websockets';
import { Server, Socket } from 'socket.io';

@WebSocketGateway(3001, { cors: true })
export class NotificationsGateway implements OnGatewayConnection {
  @WebSocketServer()
  server: Server;

  private onlineUsers = new Map<number, string>(); // userId -> socketId

  handleConnection(client: Socket) {
    const userId = client.handshake.query.userId as string;
    if (userId) {
      this.onlineUsers.set(Number(userId), client.id);
    }

    client.on('disconnect', () => {
      this.onlineUsers.forEach((value, key) => {
        if (value === client.id) this.onlineUsers.delete(key);
      });
    });
  }

  sendNotification(userId: number, message: string) {
    const socketId = this.onlineUsers.get(userId);
    if (socketId) {
      this.server.to(socketId).emit('notification', message);
    }
  }
}
