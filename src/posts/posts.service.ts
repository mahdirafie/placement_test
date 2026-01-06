import {
  Injectable,
  NotFoundException,
  UnauthorizedException,
} from '@nestjs/common';
import { CreatePostDto } from './dto/create-post.dto';
import { UpdatePostDto } from './dto/update-post.dto';
import { InjectRepository } from '@mikro-orm/nestjs';
import { Post } from './entities/post.entity';
import {
  EntityManager,
  EntityRepository,
  RequiredEntityData,
} from '@mikro-orm/postgresql';
import { UsersService } from '../users/users.service';

@Injectable()
export class PostsService {
  constructor(
    @InjectRepository(Post)
    private postRepo: EntityRepository<Post>,
    private em: EntityManager,
    private userService: UsersService,
  ) {}

  async create(createPostDto: CreatePostDto, authorId: number) {
    const user = await this.userService.findOne(authorId);
    const post = this.postRepo.create({
      title: createPostDto.title,
      content: createPostDto.content,
      author: user,
    } as RequiredEntityData<Post>);

    this.em.persist(post);
    await this.em.flush();
    return { message: 'post created successfully!', post };
  }

  async findAll() {
    return await this.postRepo.findAll();
  }

  async findOne(id: number) {
    const post = await this.postRepo.findOne({ pid: id }, {populate: ['author']});
    if (!post) {
      throw new NotFoundException('Post Not Found!');
    }
    return post;
  }

  async update(id: number, updatePostDto: UpdatePostDto, authorId: number) {
    const post = await this.postRepo.findOne({ pid: id });
    if (!post) {
      throw new NotFoundException('POST NOT FOUND!');
    }

    if (post.author.uid !== authorId)
      throw new UnauthorizedException(
        'You Do Not Have Access To Update this post.',
      );

    this.postRepo.assign(post, updatePostDto);

    await this.em.flush();
    return { message: 'Post Updated Successfully!', post };
  }

  async remove(id: number) {
    const deletedCount = await this.postRepo.nativeDelete({ pid: id });
    if (!deletedCount) throw new NotFoundException('Post not found');

    return { message: 'Post removed successfully' };
  }
}
