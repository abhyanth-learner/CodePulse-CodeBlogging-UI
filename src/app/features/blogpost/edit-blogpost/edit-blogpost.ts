import { CategoryService } from './../../category/services/category-service';
import { Component, effect, inject, input } from '@angular/core';
import { BlogPostService } from '../services/blog-post-service';
import { FormGroup, FormControl, Validators, ReactiveFormsModule } from '@angular/forms';
import { MarkdownComponent } from 'ngx-markdown';
import { UpdateBlogPostRequest } from '../models/blogpost.model';
import { Router } from '@angular/router';
import { ImageSelector } from "../../../shared/components/image-selector/image-selector";
import { ImageSelectorService } from '../../../shared/services/image-selector-service';

@Component({
  selector: 'app-edit-blogpost',
  imports: [ReactiveFormsModule, MarkdownComponent],
  templateUrl: './edit-blogpost.html',
  styleUrl: './edit-blogpost.css',
})
export class EditBlogpost {
  id = input<string>();
  blogPostService = inject(BlogPostService);
  categoryService=inject(CategoryService);
  imageSelectorService=inject(ImageSelectorService)
  router=inject(Router);
  private blogPostRef = this.blogPostService.getAllBlogPostById(this.id);
  blogPostResponse = this.blogPostRef.value;
  private categoriesRef=this.categoryService.getAllCategories();
  categoriesResponse=this.categoriesRef.value;
  editBlogPostForm = new FormGroup({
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
    categories: new FormControl<string[]>([]),
  });

  effectRef = effect(() => {
    if (this.blogPostResponse()) {
      this.editBlogPostForm.patchValue({
        title: this.blogPostResponse()?.title,
        shortDescription: this.blogPostResponse()?.shortDescription,
        content: this.blogPostResponse()?.content,
        author: this.blogPostResponse()?.author,
        featuredImageUrl: this.blogPostResponse()?.featuredImageUrl,
        isVisible: this.blogPostResponse()?.isVisible,
        publishedDate: new Date(this.blogPostResponse()?.publishedDate!)
          .toISOString()
          .split('T')[0],
        UrlHandle: this.blogPostResponse()?.urlHandle,
        categories:this.blogPostResponse()?.categories.map(x=>x.id),
      });
    }
  });

  onSubmit() {
    const id=this.id();
    if(id && this.editBlogPostForm.valid){
    const blogPostFormValues = this.editBlogPostForm.getRawValue();
    const requestDto: UpdateBlogPostRequest = {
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

    this.blogPostService.updateBlogPostById(id,requestDto).subscribe({
      next:()=>{
        this.router.navigate(['admin/blogposts'])
      },
      error:()=>{}
    });
  }
}

onDelete(){
  const id=this.id();
    if(id ){
      this.blogPostService.deleteBlogPostById(id).subscribe({
      next:()=>{
        this.router.navigate(['admin/blogposts'])
      },
      error:()=>{}
    });
    }
}

openImageSelector(){
  this.imageSelectorService.openImageSelector();
}

selectedImageEffect=effect(()=>{
  const selectedImageUrl=this.imageSelectorService.selectedImage();
  if(selectedImageUrl){
    this.editBlogPostForm.patchValue({
      featuredImageUrl:selectedImageUrl
    })
  }
})
}
