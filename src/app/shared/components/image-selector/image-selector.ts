import { Component, inject, signal } from '@angular/core';
import { ImageSelectorService } from '../../services/image-selector-service';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { BlogImage } from '../models/image.model';

@Component({
  selector: 'app-image-selector',
  imports: [ReactiveFormsModule],
  templateUrl: './image-selector.html',
  styleUrl: './image-selector.css',
})
export class ImageSelector {
imageSelectorService=inject(ImageSelectorService);
router=inject(Router);
showImageSelector=this.imageSelectorService.showImageSelector.asReadonly();
hideImageSelector(){
  this.imageSelectorService.closeImageSelector();}

  imageSelectorUploadForm=new FormGroup({
    file:new FormControl<File |null |undefined>(null,{
      nonNullable:true,
      validators:[Validators.required]
    }),
        name:new FormControl<string>('',{
      nonNullable:true,
      validators:[Validators.required,Validators.maxLength(100)]
    }),
        title:new FormControl<string>("",{
      nonNullable:true,
      validators:[Validators.required,Validators.maxLength(100)]
    })
  });
  id=signal<string | undefined>(undefined);
  onSubmit(){
    if(this.imageSelectorUploadForm.valid){
      const imageFormValues = this.imageSelectorUploadForm.getRawValue();
      this.imageSelectorService.uploadImage(imageFormValues.file!,imageFormValues.name,imageFormValues.title).subscribe({
      next:(response)=>{
        this.id.set(response.id)
        this.imageSelectorUploadForm.reset()
      },
      error:()=>{}
    });
    }
  }

  onFileSelect(event:Event){
    const input =event.target as HTMLInputElement
    if(!input.files || input.files?.length===0){
      return
    }

    const file =input.files[0];
    this.imageSelectorUploadForm.patchValue({
      file:file
    });
  }
  imagesRef=this.imageSelectorService.getAllImages(this.id);
  isLoading=this.imagesRef.isLoading;
  images=this.imagesRef.value

  onSlectImage(image:BlogImage){
      this.imageSelectorService.selectImage(image.url)
  }
}
