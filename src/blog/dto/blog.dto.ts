import { IsNotEmpty, IsString } from 'class-validator';

export class BlogDto {
  @IsNotEmpty()
  @IsString()
  title: string;

  @IsNotEmpty()
  @IsString()
  content: string;
}

export type Blog = BlogDto & { id: string };
