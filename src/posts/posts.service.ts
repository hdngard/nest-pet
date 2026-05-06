import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { Post } from './posts.model';
import { InjectModel } from '@nestjs/sequelize';
import { CreatePostDto } from './dto/create-post.dto';

@Injectable()
export class PostsService {
  constructor(
    @InjectModel(Post)
    private postRepository: typeof Post,
  ) {}

  async createPost(dto: CreatePostDto & { image?: string }): Promise<Post> {
    const post = await this.postRepository.create(dto);
    return post;
  }

  async getAllPosts() {
    const posts = await this.postRepository.findAll({
      include: { all: true },
    });
    return posts;
  }

  async getPostById(id: number): Promise<Post> {
    const post = await this.postRepository.findByPk(id, {
      include: { all: true },
    });
    if (!post) {
      throw new HttpException('Post not found', HttpStatus.NOT_FOUND);
    }
    return post;
  }

  async updatePost(
    id: number,
    dto: CreatePostDto & { image?: string },
  ): Promise<Post> {
    const post = await this.postRepository.findByPk(id);
    if (!post) {
      throw new HttpException('Post not found', HttpStatus.NOT_FOUND);
    }
    await post.update(dto);
    return post;
  }

  async deletePost(id: number): Promise<void> {
    const post = await this.postRepository.findByPk(id);
    if (!post) {
      throw new HttpException('Post not found', HttpStatus.NOT_FOUND);
    }
    await post.destroy();
  }
}
