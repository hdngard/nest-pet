import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsNotEmpty, IsNumber } from 'class-validator';

export class CreatePostDto {
  @ApiProperty({ example: 'My First Post', description: 'Post title' })
  @IsString({ message: 'Title must be a string' })
  @IsNotEmpty({ message: 'Title is required' })
  readonly title: string;

  @ApiProperty({
    example: 'This is the content of my post',
    description: 'Post content',
  })
  @IsString({ message: 'Content must be a string' })
  @IsNotEmpty({ message: 'Content is required' })
  readonly content: string;

  @ApiProperty({ example: 1, description: 'User ID' })
  @IsNumber({}, { message: 'UserId must be a number' })
  @IsNotEmpty({ message: 'UserId is required' })
  readonly userId: number;
}
