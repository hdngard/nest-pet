import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Post,
  Put,
  UploadedFile,
  UseInterceptors,
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { PostsService } from './posts.service';
import { CreatePostDto } from './dto/create-post.dto';
import {
  ApiOperation,
  ApiResponse,
  ApiTags,
  ApiConsumes,
  ApiBody,
} from '@nestjs/swagger';
import { Post as PostModel } from './posts.model';
import { FilesService } from 'src/files/files.service';

@ApiTags('Posts')
@Controller('posts')
export class PostsController {
  constructor(
    private postsService: PostsService,
    private filesService: FilesService,
  ) {}

  @ApiOperation({ summary: 'Create post' })
  @ApiResponse({ status: 200, type: PostModel })
  @ApiConsumes('multipart/form-data')
  @ApiBody({
    schema: {
      type: 'object',
      properties: {
        title: { type: 'string' },
        content: { type: 'string' },
        userId: { type: 'number' },
        image: {
          type: 'string',
          format: 'binary',
        },
      },
    },
  })
  @UseInterceptors(FileInterceptor('image'))
  @Post()
  async create(@Body() postDto: CreatePostDto, @UploadedFile() image?: any) {
    let imagePath: string | undefined;
    if (image) {
      imagePath = await this.filesService.saveFile(image);
    }
    return this.postsService.createPost({ ...postDto, image: imagePath });
  }

  @ApiOperation({ summary: 'Get all posts' })
  @ApiResponse({ status: 200, type: [PostModel] })
  @Get()
  getAll() {
    return this.postsService.getAllPosts();
  }

  @ApiOperation({ summary: 'Get post by id' })
  @ApiResponse({ status: 200, type: PostModel })
  @Get(':id')
  getById(@Param('id') id: number) {
    return this.postsService.getPostById(id);
  }

  @ApiOperation({ summary: 'Update post' })
  @ApiResponse({ status: 200, type: PostModel })
  @ApiConsumes('multipart/form-data')
  @ApiBody({
    schema: {
      type: 'object',
      properties: {
        title: { type: 'string' },
        content: { type: 'string' },
        userId: { type: 'number' },
        image: {
          type: 'string',
          format: 'binary',
        },
      },
    },
  })
  @UseInterceptors(FileInterceptor('image'))
  @Put(':id')
  async update(
    @Param('id') id: number,
    @Body() postDto: CreatePostDto,
    @UploadedFile() image?: any,
  ) {
    let imagePath: string | undefined;
    if (image) {
      const post = await this.postsService.getPostById(id);
      if (post.image) {
        await this.filesService.deleteFile(post.image);
      }
      imagePath = await this.filesService.saveFile(image);
    }
    return this.postsService.updatePost(id, { ...postDto, image: imagePath });
  }

  @ApiOperation({ summary: 'Delete post' })
  @ApiResponse({ status: 200 })
  @Delete(':id')
  async delete(@Param('id') id: number) {
    const post = await this.postsService.getPostById(id);
    if (post.image) {
      await this.filesService.deleteFile(post.image);
    }
    return this.postsService.deletePost(id);
  }
}
