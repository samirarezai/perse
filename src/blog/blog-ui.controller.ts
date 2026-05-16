import {
  Body,
  Controller,
  Delete,
  Get,
  Header,
  Param,
  Post,
} from '@nestjs/common';
import { BlogService } from './blog.service';
import { BlogDto } from './dto/blog.dto';
import { Blog } from './schema/blog.schema';

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function renderBlogItem(blog: Blog): string {
  const id = String(blog._id);
  return `<li id="blog-${id}">
  <strong>${escapeHtml(blog.title)}</strong>
  <p>${escapeHtml(blog.content)}</p>
  <button type="button" hx-delete="/blog/ui/${id}" hx-target="closest li" hx-swap="outerHTML" hx-confirm="Delete this post?">Delete</button>
</li>`;
}

function renderBlogList(blogs: Blog[]): string {
  if (blogs.length === 0) {
    return '<li class="empty">No posts yet.</li>';
  }
  return blogs.map(renderBlogItem).join('');
}

@Controller('blog/ui')
export class BlogUiController {
  constructor(private readonly blogService: BlogService) {}

  @Get('list')
  @Header('Content-Type', 'text/html; charset=utf-8')
  async list(): Promise<string> {
    const blogs = await this.blogService.getBlogs();
    return renderBlogList(blogs);
  }

  @Post()
  @Header('Content-Type', 'text/html; charset=utf-8')
  async create(@Body() body: BlogDto): Promise<string> {
    const blog = await this.blogService.createBlog(body);
    return renderBlogItem(blog);
  }

  @Delete(':id')
  @Header('Content-Type', 'text/html; charset=utf-8')
  async remove(@Param('id') id: string): Promise<string> {
    await this.blogService.deleteBlog(id);
    return '';
  }
}
