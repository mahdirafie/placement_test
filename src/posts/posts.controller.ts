import { Controller, Get, Post, Body, Patch, Param, Delete, UseGuards, ValidationPipe, Request } from '@nestjs/common';
import { PostsService } from './posts.service';
import { CreatePostDto } from './dto/create-post.dto';
import { UpdatePostDto } from './dto/update-post.dto';
import { AuthGuard } from '@nestjs/passport';
import { AdminGuard } from '../auth/admin.guard';

@UseGuards(AuthGuard('myjwt'))
@Controller('posts')
export class PostsController {
  constructor(private readonly postsService: PostsService) {}

  @Post()
  create(@Body(ValidationPipe) createPostDto: CreatePostDto, @Request() req: any) {
    return this.postsService.create(createPostDto, (req.user.uid));
  }

  @UseGuards(AdminGuard)
  @Get()
  findAll() {
    return this.postsService.findAll();
  }

  @UseGuards(AdminGuard)
  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.postsService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body(ValidationPipe) updatePostDto: UpdatePostDto, @Request() req: any) {
    return this.postsService.update(+id, updatePostDto, req.user.uid);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.postsService.remove(+id);
  }
}
