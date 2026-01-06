import { Controller, Get, Post, Body, Patch, Param, Delete, Request, UseGuards, ValidationPipe } from '@nestjs/common';
import { CommentsService } from './comments.service';
import { CreateCommentDto } from './dto/create-comment.dto';
import { UpdateCommentDto } from './dto/update-comment.dto';
import { AuthGuard } from '@nestjs/passport';

@UseGuards(AuthGuard('myjwt'))
@Controller('comments')
export class CommentsController {
  constructor(private readonly commentsService: CommentsService) {}

  @Post()
  create(@Body(ValidationPipe) createCommentDto: CreateCommentDto, @Request() req: any) {
    return this.commentsService.create(createCommentDto, req.user.uid);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body(ValidationPipe) updateCommentDto: UpdateCommentDto, @Request() req: any) {
    return this.commentsService.update(+id, updateCommentDto, req.user.uid);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.commentsService.remove(+id);
  }
}
