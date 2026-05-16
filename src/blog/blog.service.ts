import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { BlogDto } from './dto/blog.dto';
import { Blog } from './schema/blog.schema';

@Injectable()
export class BlogService {
  constructor(
    @InjectModel(Blog.name)
    private readonly blogModel: Model<Blog>,
  ) {}

  async getBlogs(): Promise<Blog[]> {
    return this.blogModel.find().exec();
  }
  async createBlog(blog: BlogDto): Promise<Blog> {
    const newBlog = new this.blogModel(blog);
    return await newBlog.save();
  }

  async getBlog(id: string): Promise<Blog> {
    const blog = await this.blogModel.findById(id).exec();
    if (!blog) {
      throw new NotFoundException('Blog not found');
    }
    return blog;
  }

  async updateBlog(id: string, blog: BlogDto): Promise<Blog> {
    const updated = await this.blogModel
      .findByIdAndUpdate(id, blog, { new: true })
      .exec();
    if (!updated) {
      throw new NotFoundException('Blog not found');
    }
    return updated;
  }

  async deleteBlog(id: string): Promise<void> {
    const deleted = await this.blogModel.findByIdAndDelete(id).exec();
    if (!deleted) {
      throw new NotFoundException('Blog not found');
    }
  }
}
