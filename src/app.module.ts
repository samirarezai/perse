import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { BlogModule } from './blog/blog.module';

@Module({
  imports: [
    BlogModule,
    MongooseModule.forRoot('mongodb://localhost:27017/perse'),
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
