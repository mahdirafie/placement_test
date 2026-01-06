import {
  Injectable,
  NotFoundException,
  UnauthorizedException,
} from '@nestjs/common';
import { CreateCommentDto } from './dto/create-comment.dto';
import { UpdateCommentDto } from './dto/update-comment.dto';
import { InjectRepository } from '@mikro-orm/nestjs';
import { Comment } from './entities/comment.entity';
import {
  EntityManager,
  EntityRepository,
  RequiredEntityData,
} from '@mikro-orm/core';
import { PostsService } from '../posts/posts.service';
import { UsersService } from '../users/users.service';
import { NotificationService } from '../notifications/notifications.service';

@Injectable()
export class CommentsService {
  constructor(
    @InjectRepository(Comment)
    private commentRepo: EntityRepository<Comment>,
    private em: EntityManager,
    private postService: PostsService,
    private userService: UsersService,
    private notificationService: NotificationService,
  ) {}

  async create(createCommentDto: CreateCommentDto, senderId: number) {
    const post = await this.postService.findOne(createCommentDto.pid);
    const sender = await this.userService.findOne(senderId);
    const comment = this.commentRepo.create({
      content: createCommentDto.content,
      post,
      sender,
    } as RequiredEntityData<Comment>);

    this.em.persist(comment);
    await this.em.flush();

    if (post.author.uid !== senderId && post.author.uid) {
      await this.notificationService.createNotification({
        recipientId: post.author.uid,
        message: `User '${sender.fullName}' (${sender.uid}) commented on your post:\n${comment.content}`,
        channel: post.author.preferredChannel,
      });
    }

    return comment;
  }

  async update(
    id: number,
    updateCommentDto: UpdateCommentDto,
    senderId: number,
  ) {
    const comment = await this.commentRepo.findOne({ cid: id });
    if (!comment) throw new NotFoundException('Comment Not Found!');

    if (comment.sender.uid !== senderId)
      throw new UnauthorizedException(
        'You do Not have access to update this comment!',
      );

    this.commentRepo.assign(comment, updateCommentDto);
    await this.em.flush();

    return { message: 'comment updated successfully!' };
  }

  async remove(id: number) {
    const deleteCounts = await this.commentRepo.nativeDelete({ cid: id });
    if (!deleteCounts)
      throw new NotFoundException('The Comment does not exist!');

    return { message: 'Comment removed successfully!' };
  }
}
