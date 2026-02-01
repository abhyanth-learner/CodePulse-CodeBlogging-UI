import { routes } from './../../../app.routes';
import { Component, inject, input, effect } from '@angular/core';
import { CategoryService } from '../services/category-service';
import { FormGroup, FormControl, Validators, ReactiveFormsModule } from '@angular/forms';
import { EditcategoryRequest } from '../models/category.model';
import { Router } from '@angular/router';

@Component({
  selector: 'app-edit-category',
  imports: [ReactiveFormsModule],
  templateUrl: './edit-category.html',
  styleUrl: './edit-category.css',
})
export class EditCategory {
  private router=inject(Router);
  constructor() {
    effect(() => {
      if (this.categoryService.editCategoryStatus() == 'success') {
        this.categoryService.editCategoryStatus.set('idle')
        this.router.navigate(['/admin','categories'])
      }
      if (this.categoryService.editCategoryStatus() == 'error') {
        console.log("Add Category Failed")
      }
    });    
  }
id=input<string>();
categoryService=inject(CategoryService);

categoryResourcsRef=this.categoryService.getCategoryById(this.id);
categoryResponse=this.categoryResourcsRef.value;

  editCategoryFormGroup = new FormGroup({
    name: new FormControl<string>('', {
      nonNullable: true,
      validators: [Validators.required, Validators.maxLength(100)],
    }),
    urlHandle: new FormControl<string>('', {
      nonNullable: true,
      validators: [Validators.required, Validators.maxLength(100)],
    }),
  });
  get nameFormControl() {
    return this.editCategoryFormGroup.controls.name;
  }

  get urlHandleFormControl() {
    return this.editCategoryFormGroup.controls.urlHandle;
  }
effectRef=effect(()=>{
  this.editCategoryFormGroup.controls.name.patchValue(this.categoryResponse()?.name??'')
  this.editCategoryFormGroup.controls.urlHandle.patchValue(this.categoryResponse()?.urlHandle??'')
})

  onSubmit() {
      const id=this.id();
    if(!this.editCategoryFormGroup.valid || !id){
      return;
    }
    const editCategoryFormValue = this.editCategoryFormGroup.getRawValue();

    const editCategoryRequestDto: EditcategoryRequest = {
      name: editCategoryFormValue.name,
      urlHandle: editCategoryFormValue.urlHandle,
    };
    this.categoryService.editCategory(id,editCategoryRequestDto);    
  }

  deleteCategory(){
    const id=this.id();
    if(!id){
      return
    }

    this.categoryService.deleteCategory(id).subscribe({
      next:()=>{
        this.router.navigate(['/admin/categories']);
      },
      error:()=>{
        console.error('Something went wrong!')
      }
    })
  }
}
