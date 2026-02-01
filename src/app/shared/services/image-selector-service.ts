import { inject, Injectable, signal, WritableSignal } from '@angular/core';
import { environment } from '../../../environments/environment';
import { HttpClient, httpResource, HttpResourceRef } from '@angular/common/http';
import { Observable } from 'rxjs';
import { BlogImage } from '../components/models/image.model';

@Injectable({
  providedIn: 'root',
})
export class ImageSelectorService {
  showImageSelector=signal<boolean>(false)
  selectedImage=signal<string|null>(null)
      private http = inject(HttpClient);
  private apiBasedUrl = environment.apiBasedUrl;

  openImageSelector(){
    this.showImageSelector.set(true)
  }

    closeImageSelector(){
    this.showImageSelector.set(false)
  }

  uploadImage(file:File,fileName:string,title:string):Observable<BlogImage>{
    const formdata=new FormData();
    formdata.append('file',file);
    formdata.append('fileName',fileName);
    formdata.append('title',title)

    return this.http.post<BlogImage>(`${this.apiBasedUrl}/api/images`,formdata)
  }

  getAllImages(id:WritableSignal<string |undefined>):HttpResourceRef<BlogImage[] | undefined>{
    return httpResource<BlogImage[]>(()=>{
      id();
      return `${this.apiBasedUrl}/api/images`
    })
  }

  selectImage(imageurl:string){
    this.selectedImage.set(imageurl);
    this.closeImageSelector();
  }

}
