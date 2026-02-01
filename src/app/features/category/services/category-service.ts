import { HttpClient, httpResource } from '@angular/common/http';
import { inject, Injectable, InputSignal, signal } from '@angular/core';
import { AddcategoryRequest, Category, EditcategoryRequest } from '../models/category.model';
import { environment } from '../../../../environments/environment';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class CategoryService {
  private http = inject(HttpClient);
  private apiBasedUrl = environment.apiBasedUrl;

  addCategoryStatus = signal<'idle' | 'loading' | 'error' | 'success'>('idle');
  editCategoryStatus = signal<'idle' | 'loading' | 'error' | 'success'>('idle');

  addCategory(category: AddcategoryRequest) {
    this.addCategoryStatus.set('loading');
    this.http.post<void>(`${this.apiBasedUrl}/api/Categories`, category,{
      withCredentials:true
    }).subscribe({
      next: () => {
        this.addCategoryStatus.set('success');
      },
      error: () => {
        this.addCategoryStatus.set('error');
      },
    });
  }

  getAllCategories() {
    return httpResource<Category[]>(() => `${this.apiBasedUrl}/api/Categories`);
  }

  getCategoryById(id: InputSignal<string | undefined>) {
    return httpResource<Category>(() => `${this.apiBasedUrl}/api/categories/${id()}`);
  }

  editCategory(id: string, editcategoryRequestDto: EditcategoryRequest) {
    this.editCategoryStatus.set('loading');
    this.http
      .put<void>(`${this.apiBasedUrl}/api/Categories/${id}`, editcategoryRequestDto,{
      withCredentials:true
    })
      .subscribe({
        next: () => {
          this.editCategoryStatus.set('success');
        },
        error: () => {
          this.editCategoryStatus.set('error');
        },
      });
  }

  deleteCategory(id:string):Observable<void>{
     return this.http.delete<void>(`${this.apiBasedUrl}/api/categories/${id}`,{
      withCredentials:true
    })
  }
}
