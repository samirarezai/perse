import { Injectable, NotFoundException } from '@nestjs/common';
import { uuid } from 'uuidv4';
import { Blog, BlogDto } from './dto/blog.dto';

@Injectable()
export class BlogService {
  private readonly blogs: Blog[] = [];

  createBlog(blog: BlogDto): Blog {
    const newBlog: Blog = {
      id: uuid(),
      ...blog,
    };
    this.blogs.push(newBlog);
    return newBlog;
  }

  getBlog(id: string): Blog {
    const blog = this.blogs.find((blog) => blog.id === id);
    if (!blog) {
      throw new NotFoundException('Blog not found');
    }
    return blog;
  }

  getBlogs(): Blog[] {
    return this.blogs;
  }

  updateBlog(id: string, blog: BlogDto): Blog {
    const index = this.blogs.findIndex((blog) => blog.id === id);
    if (index === -1) {
      throw new NotFoundException('Blog not found');
    }
    const updated: Blog = { id: id, ...blog };
    this.blogs[index] = updated;
    return updated;
  }

  deleteBlog(id: string): void {
    const index = this.blogs.findIndex((blog) => blog.id === id);
    if (index === -1) {
      throw new NotFoundException('Blog not found');
    }
    this.blogs.splice(index, 1);
  }
}
