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
import { BlogDto, type Blog } from './dto/blog.dto';

@ApiTags('Blog')
@Controller('blog')
export class BlogController {
  constructor(private readonly blogService: BlogService) {}
  @Get()
  getBlogs(@Query() query: any): Blog[] {
    return this.blogService.getBlogs();
  }

  @Get(':id')
  getBlog(@Param('id') id: string): Blog {
    return this.blogService.getBlog(id);
  }

  @Get('category')
  getCategory(): string {
    return 'Category';
  }

  @Post()
  createBlog(@Body() body: BlogDto) {
    return this.blogService.createBlog(body);
  }

  @Put(':id')
  updateBlog(@Param('id') id: string, @Body() body: BlogDto): Blog {
    return this.blogService.updateBlog(id, body);
  }

  @Delete(':id')
  deleteBlog(@Param('id') id: string): void {
    return this.blogService.deleteBlog(id);
  }
}
