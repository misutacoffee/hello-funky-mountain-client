import { inject, Service } from '@angular/core';
import { ApiService } from './api.service';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { v4 as uuid } from 'uuid';
import { User } from '../interfaces/user';

@Service()
export class UserService {
  private apiServ = inject(ApiService);
  private readonly storageKey = 'user';

  getUser(){
    const value:any = localStorage.getItem(this.storageKey);
    const user:any = JSON.parse(value);
    return user
  }

  setUser(user:any){
    const value:string = JSON.stringify(user);
    localStorage.setItem(this.storageKey, value);
  }

  clearUser(){
    localStorage.removeItem(this.storageKey);
  }

  filterUsers(users:any, filterOptions:any){
    let filtered:any = users?.sort((a:User, b:User) => a.name?.localeCompare(b.name));
    if(filterOptions?.activeOnly){
      filtered = filtered?.filter((user:any) => user?.is_active);
    }
    return filtered
  }

  createNew(){
    return {
      name: null,
      email: null,
      // email_verified_at: null,
      // password: null,
      is_active: true,
      is_approved: false,
      uuid: uuid(), 
    }
  }

  buildForm(user:any = null){
    return new FormGroup({
      name: new FormControl(user?.name, [Validators.required]),
      email: new FormControl(user?.email, [Validators.required]),
      // email_verified_at: new FormControl(user?.email_verified_at),
      // password: new FormControl(user?.password, [Validators.required]),
      is_active: new FormControl(user?.is_active),
      is_approved: new FormControl(user?.is_approved, [Validators.required]),
      uuid: new FormControl(user?.uuid, [Validators.required]),
    }); 
  }

  async index() {
    return new Promise((resolve, reject) => {
      this.apiServ.get('users').subscribe({
        next: (results:any) => {
          resolve(results);
        }, 
        error: (error:any) => {
          reject(error);
        }
      });
    });
  }

  async show(uuid: string) {
    return new Promise((resolve, reject) => {
      this.apiServ.get(`users/${uuid}`).subscribe({
        next: (results:any) => {
          resolve(results);
        }, 
        error: (error:any) => {
          reject(error);
        }
      });
    });
  }

  async create(){
    return new Promise((resolve, reject) => {
      this.apiServ.get('users/create').subscribe({
        next: (results:any) => {
          resolve(this.createNew());
          resolve(results);
        }, 
        error: (error:any) => {
          reject(error);
        }
      });
    });
  }

  async edit(uuid:string){
    return new Promise((resolve, reject) => {
      this.apiServ.get(`users/${uuid}/edit`).subscribe({
        next: (results:any) => {
          resolve(results);
        }, 
        error: (error:any) => {
          reject(error);
        }
      });
    });
  }

  async store(user:any){
    return new Promise((resolve, reject) => {
      this.apiServ.post('users', user).subscribe({
        next: (results:any) => {
          resolve(results);
        }, 
        error: (results:any) => {
          resolve(results?.error);
          reject(results);
        }
      });
    });
  }

  async update(user:any){
    return new Promise((resolve, reject) => {
      this.apiServ.put(`users/${user.uuid}`, user).subscribe({
        next: (results:any) => {
          resolve(results);
        }, 
        error: (results:any) => {
          resolve(results?.error);
          reject(results);
        }
      });
    });
  }

  async delete(uuid:string){
    return new Promise((resolve, reject) => {
      this.apiServ.delete(`users/${uuid}`).subscribe({
        next: (results:any) => {
          resolve(results);
        }, 
        error: (results:any) => {
          resolve(results?.error);
          reject(results);
        }
      });
    });
  }

}
