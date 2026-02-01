import { HttpClient, httpResource, HttpResourceRef, HttpResourceRequest } from '@angular/common/http';
import { inject, Injectable, signal } from '@angular/core';
import { environment } from '../../../environments/environment';
import { Observable, tap } from 'rxjs';
import { LoginResponse, User } from './models/auth.models';
import { Router } from '@angular/router';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  user=signal<User |null>(null);
  router=inject(Router);
  private http = inject(HttpClient);
  private apiBasedUrl = environment.apiBasedUrl;

  login(email:string,password:string):Observable<LoginResponse>{
    console.log("here3")
    return this.http.post<LoginResponse>(`${this.apiBasedUrl}/api/auth/login`,{
      email:email,password:password
    },{
      withCredentials:true
    }).pipe(
      tap((userResponse)=>this.setUser(userResponse))
    )
  }

  loadUser():HttpResourceRef<User | undefined>{
    return httpResource<User>(()=>{
      const request:HttpResourceRequest={
        url:`${this.apiBasedUrl}/api/auth/me`,
        withCredentials:true
      }
      return request
    })
  }

  logout(){
     this.http.post<void>(`${this.apiBasedUrl}/api/auth/logout`,{},{
      withCredentials:true
    }).subscribe({
      next:()=>{
        console.log("here2")
        this.setUser(null)
        this.router.navigate([' '])
      },
      error:()=>{}
    })
  }

  setUser(updatedUser:User|null){
    console.log("here4")
    if(updatedUser){
    this.user.set({
      email:updatedUser.email,
      roles:updatedUser.roles.map(r=>r.toLowerCase())
    })
  }
  else{
  this.user.set(null)
  }
  }
}
