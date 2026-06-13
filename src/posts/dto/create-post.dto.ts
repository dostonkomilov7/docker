import { ApiProperty } from '@nestjs/swagger';
import { IsMongoId, IsNotEmpty } from 'class-validator';

export class CreatePostDto {
  @ApiProperty({ example: 'My first post' })
  @IsNotEmpty()
  title: string;

  @ApiProperty({ example: 'This is the content of the post' })
  @IsNotEmpty()
  content: string;

  @ApiProperty({ example: '60f7c2b5e1d3c2a1b8e4f1a2' })
  @IsMongoId()
  author: string;
}
