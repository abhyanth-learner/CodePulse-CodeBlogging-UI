import { HttpClient, httpResource, HttpResourceRef } from '@angular/common/http';
import { inject, Injectable, InputSignal } from '@angular/core';
import { environment } from '../../../../environments/environment';
import { AddBlogPostRequest, BlogPost, UpdateBlogPostRequest } from '../models/blogpost.model';
import { Observable } from 'rxjs';
import { BlogpostList } from '../blogpost-list/blogpost-list';

@Injectable({
  providedIn: 'root',
})
export class BlogPostService {
    private http = inject(HttpClient);
  private apiBasedUrl = environment.apiBasedUrl;

  createBlogPost(data:AddBlogPostRequest):Observable<BlogPost>{

    return this.http.post<BlogPost>(`${this.apiBasedUrl}/api/blogposts`,data,{
      withCredentials:true
    });

  }

  getAllBlogPost():HttpResourceRef<BlogPost[] | undefined>{

    return httpResource<BlogPost[]>(()=>`${this.apiBasedUrl}/api/blogposts`)

  }

    getAllBlogPostById(id:InputSignal<string |undefined>):HttpResourceRef<BlogPost | undefined>{

    return httpResource<BlogPost>(()=>`${this.apiBasedUrl}/api/blogposts/${id()}`)

  }

  updateBlogPostById(id:string,body:UpdateBlogPostRequest):Observable<BlogPost>{
    return this.http.put<BlogPost>(`${this.apiBasedUrl}/api/blogposts/${id}`,body,{
      withCredentials:true
    })
  }

    deleteBlogPostById(id:string):Observable<BlogPost>{
    return this.http.delete<BlogPost>(`${this.apiBasedUrl}/api/blogposts/${id}`,{
      withCredentials:true
    })
  }
     getAllBlogPostByUrlhandle(urlhandle:InputSignal<string |undefined>):HttpResourceRef<BlogPost | undefined>{

    return httpResource<BlogPost>(()=>`${this.apiBasedUrl}/api/blogposts/${urlhandle()}`)

  }

}
