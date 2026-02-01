import { Component, effect, inject } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { BlogPostService } from '../services/blog-post-service';
import { AddBlogPostRequest } from '../models/blogpost.model';
import { Router } from '@angular/router';
import { MarkdownComponent } from "ngx-markdown";
import { CategoryService } from '../../category/services/category-service';
import { ImageSelectorService } from '../../../shared/services/image-selector-service';

@Component({
  selector: 'app-add-blogpost',
  imports: [ReactiveFormsModule, MarkdownComponent],
  templateUrl: './add-blogpost.html',
  styleUrl: './add-blogpost.css',
})
export class AddBlogpost {
  blogPostService=inject(BlogPostService);
  categoryService=inject(CategoryService);
  router=inject(Router);
  imageSelectorService=inject(ImageSelectorService);
  private categoryResourceRef=this.categoryService.getAllCategories();
  categoriesResponse=this.categoryResourceRef.value;
  addBlogPostForm = new FormGroup({
    title: new FormControl<string>('', {
      nonNullable: true,
      validators: [Validators.required, Validators.minLength(10), Validators.maxLength(100)],
    }),
    shortDescription: new FormControl<string>('', {
      nonNullable: true,
      validators: [Validators.required, Validators.minLength(10), Validators.maxLength(300)],
    }),
    content: new FormControl<string>('', {
      nonNullable: true,
      validators: [Validators.required, Validators.minLength(10)],
    }),
    featuredImageUrl: new FormControl<string>('', {
      nonNullable: true,
      validators: [Validators.required, Validators.maxLength(200)],
    }),
    UrlHandle: new FormControl<string>('', {
      nonNullable: true,
      validators: [Validators.required, Validators.maxLength(200)],
    }),
    publishedDate: new FormControl<string>(new Date().toISOString().split('T')[0], {
      nonNullable: true,
      validators: [Validators.required],
    }),
    author: new FormControl<string>('', {
      nonNullable: true,
      validators: [Validators.required, Validators.maxLength(100)],
    }),
    isVisible: new FormControl<boolean>(true, {
      nonNullable: true,
    }),
    categories:new FormControl<string[]>([])
  });

  onSubmit(){
    const blogPostFormValues=this.addBlogPostForm.getRawValue();
    const requestDto: AddBlogPostRequest = {
      title: blogPostFormValues.title,
      shortDescription: blogPostFormValues.shortDescription,
      content: blogPostFormValues.content,
      author: blogPostFormValues.author,
      featuredImageUrl: blogPostFormValues.featuredImageUrl,
      isVisible: blogPostFormValues.isVisible,
      urlHandle: blogPostFormValues.UrlHandle,
      publishedDate: new Date(blogPostFormValues.publishedDate),
      categories:blogPostFormValues.categories ??[]
    };

    this.blogPostService.createBlogPost(requestDto).subscribe({
      next:()=>{
        this.router.navigate(['admin/blogposts'])
      },
      error:()=>{}
    });
  }
  selectedImageEffect=effect(()=>{
  const selectedImageUrl=this.imageSelectorService.selectedImage();
  if(selectedImageUrl){
    this.addBlogPostForm.patchValue({
      featuredImageUrl:selectedImageUrl
    })
  }
})
}




