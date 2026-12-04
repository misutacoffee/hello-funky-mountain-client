import { Service, inject, signal, computed } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { ApiService } from './api.service';
import { v4 as uuid } from 'uuid';
import { TokenService } from './token.service';
import { UserService } from './user.service';
import { Router } from '@angular/router';
import { SettingsService } from './settings.service';

@Service()
export class AuthService {
  private apiServ = inject(ApiService);
  private router = inject(Router);
  private tokenServ = inject(TokenService);
  private userServ = inject(UserService);
  private settingsServ = inject(SettingsService);
  private _loading = signal<boolean>(true);
  private _token = signal<any>(null);
  private _user = signal<any>(null);
  readonly loading = this._loading.asReadonly();
  readonly token = this._token.asReadonly();
  readonly user = this._user.asReadonly();
  readonly isAuthenticated = computed(() => this._user() !== null);
  welcomeRedirect = signal<boolean>(true);

  async initialize(){
    this._loading.set(true);
    this.settingsServ.initialize();
    try{
      const token:any = this.tokenServ.getToken();
      const user:any = this.userServ.getUser();
      // settings 
      if(!token){
        this._token.set(null);
        this._user.set(null);
        // settings 
        if(this.welcomeRedirect()){
          this.router.navigateByUrl('welcome');
          this.welcomeRedirect.set(false);
        }
        return
      }
      this._token.set(token);
      this._user.set(user);
      // settings 
    }catch{
      this.clearSession();
    }finally{
      this._loading.set(false);
    }
  }

  setAuth(token:any, user:any){
    this.tokenServ.setToken(token);
    this.userServ.setUser(user);
    // settings 
    this._token.set(token);
    this._user.set(user);
    // settings 
  }

  verifyEmail(id:any, hash:any){
    return new Promise((resolve, reject) => {
      this.apiServ.get(`email/verify/${id}/${hash}`).subscribe({
        next: (results:any) => {
          resolve(results);
        }, 
        error: (error:any) => {
          reject(error);
        }
      });
    })
  }

  clearSession(){
    this.tokenServ.clearToken();
    this.userServ.clearUser();
    // settings 
    this._token.set(null);
    this._user.set(null);
    // settings 
  }

  async login(credentials:any){
    return new Promise((resolve) => {
      this.apiServ.post('login', credentials).subscribe({
        next: (results:any) => {
          if(results?.success){
            const token:string = results?.token;
            const user:any = results?.user;
            this.setAuth(token, user);
          }
          resolve(results);
        }, 
        error: (error:any) => {
          resolve(error);
        }, 
      });
    });
  }

  async logout(){
    return new Promise((resolve,reject) => {
      this.apiServ.post('logout', null).subscribe({
        next: (results:any) => {
          if(results?.success){
            this.clearSession();
          }
          resolve(results);
        }, 
        error: (results:any) => {
          this.clearSession();
          resolve(results?.error);
          reject(results);
        }, 
      });
    });
  }

  async register(user:any){
    return new Promise((resolve) => {
      this.apiServ.post('register', user).subscribe({
        next: (results:any) => {
          const token:string = results?.token;
          const user:any = results?.user;
          this.setAuth(token, user);
          resolve(results);
        }, 
        error: (error:any) => {
          resolve(error);
        }, 
      });
    });
  }

  async forgotPassword(form:any){
    return new Promise((resolve, reject) => {
      this.apiServ.post('forgot-password', form).subscribe({
        next: (results:any) => {
          resolve(results);
        }, 
        error: (error:any) => {
          reject(error);
        }, 
      });
    });
  }

  async resetPassword(form:any){
    return new Promise((resolve, reject) => {
      this.apiServ.post('reset-password', form).subscribe({
        next: (results:any) => {
          if(results?.success){
            const token:string = results?.token;
            const user:any = results?.user;
            this.setAuth(token, user);
          }
          resolve(results);
        }, 
        error: (error:any) => {
          reject(error);
        }, 
      });
    });
  }

  buildLoginForm(){
    return new FormGroup({
      'email': new FormControl(null, [Validators.required, Validators.email]), 
      'password': new FormControl(null, Validators.required), 
    });
  }

  buildRegisterForm(){
    return new FormGroup({
      'name': new FormControl(null, Validators.required), 
      'email': new FormControl(null, [Validators.required, Validators.email]), 
      'password': new FormControl(null, Validators.required), 
      'confirm_password': new FormControl(null, Validators.required), 
      'uuid': new FormControl(uuid(), Validators.required), 
    });
  }

  buildPasswordResetForm(){
    return new FormGroup({
      'token': new FormControl(null, Validators.required), 
      'email': new FormControl(null, [Validators.required, Validators.email]), 
      'password': new FormControl(null, Validators.required), 
      'confirm_password': new FormControl(null, Validators.required), 
    }); 
  }

  buildForgotPasswordForm(){
    return new FormGroup({
      'email': new FormControl(null, [Validators.required, Validators.email]), 
    });
  }
  
}
