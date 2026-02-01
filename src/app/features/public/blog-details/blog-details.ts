import { Component, inject, input } from '@angular/core';
import { BlogPostService } from '../../blogpost/services/blog-post-service';
import { MarkdownComponent } from "ngx-markdown";
import { DatePipe } from '@angular/common';

@Component({
  selector: 'app-blog-details',
  imports: [MarkdownComponent,DatePipe],
  templateUrl: './blog-details.html',
  styleUrl: './blog-details.css',
})
export class BlogDetails {
url=input<string |undefined>();
blogPostService=inject(BlogPostService);
blogDeatilsRef=this.blogPostService.getAllBlogPostByUrlhandle(this.url);
isLoading=this.blogDeatilsRef.isLoading;
blogDetailsResponse=this.blogDeatilsRef.value;
}
