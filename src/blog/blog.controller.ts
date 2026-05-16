import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Post,
  Put,
  Query,
} from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { BlogService } from './blog.service';
import { BlogDto } from './dto/blog.dto';
import { Blog } from './schema/blog.schema';

@ApiTags('Blog')
@Controller('blog')
export class BlogController {
  constructor(private readonly blogService: BlogService) {}
  @Get()
  async getBlogs(@Query() query: any): Promise<Blog[]> {
    return this.blogService.getBlogs();
  }

  @Get(':id')
  async getBlog(@Param('id') id: string): Promise<Blog> {
    return this.blogService.getBlog(id);
  }

  @Get('category')
  getCategory(): string {
    return 'Category';
  }

  @Post()
  async createBlog(@Body() body: BlogDto): Promise<Blog> {
    return this.blogService.createBlog(body);
  }

  @Put(':id')
  async updateBlog(
    @Param('id') id: string,
    @Body() body: BlogDto,
  ): Promise<Blog> {
    return this.blogService.updateBlog(id, body);
  }

  @Delete(':id')
  async deleteBlog(@Param('id') id: string): Promise<void> {
    return this.blogService.deleteBlog(id);
  }
}
