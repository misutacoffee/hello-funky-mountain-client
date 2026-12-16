import { Service, inject } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { v4 as uuid } from 'uuid';
import { ApiService } from './api.service';
import { Notification } from '../interfaces/notification';

@Service()
export class NotificationService {
  private apiServ = inject(ApiService);

  filterNotifications(notifications:any, filterOptions:any){
    let filtered:any = notifications?.sort((a:Notification, b:Notification) => a.title?.localeCompare(b.title));
    if(filterOptions?.activeOnly){
      filtered = filtered?.filter((notification:any) => notification?.is_active);
    }
    return filtered
  }

  createNew(){
    return {
      url: null,
      title: null,
      description: null,
      read_date: null,
      dismissed_date: null,
      is_read: null,
      user_uuid: null,
      uuid: uuid(), 
    }
  }

  buildForm(notification:any = null){
    return new FormGroup({
      url: new FormControl(notification?.url),
      title: new FormControl(notification?.title),
      description: new FormControl(notification?.description),
      read_date: new FormControl(notification?.read_date),
      dismissed_date: new FormControl(notification?.dismissed_date),
      is_read: new FormControl(notification?.is_read),
      user_uuid: new FormControl(notification?.user_uuid, [Validators.required]),
      uuid: new FormControl(notification?.uuid, [Validators.required]),
    }); 
  }

  async index() {
    return new Promise((resolve, reject) => {
      this.apiServ.get('notifications').subscribe({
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
      this.apiServ.get(`notifications/${uuid}`).subscribe({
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
      this.apiServ.get('notifications/create').subscribe({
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
      this.apiServ.get(`notifications/${uuid}/edit`).subscribe({
        next: (results:any) => {
          resolve(results);
        }, 
        error: (error:any) => {
          reject(error);
        }
      });
    });
  }

  async store(notification:any){
    return new Promise((resolve, reject) => {
      this.apiServ.post('notifications', notification).subscribe({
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

  async update(notification:any){
    return new Promise((resolve, reject) => {
      this.apiServ.put(`notifications/${notification.uuid}`, notification).subscribe({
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
      this.apiServ.delete(`notifications/${uuid}`).subscribe({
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

  async dismissAllNotifications(){
    return new Promise((resolve, reject) => {
      this.apiServ.get('/notifications/dismiss-all').subscribe({
        next: (results:any) => {
          resolve(results);
        }, 
        error: (error:any) => {
          reject(error);
        }
      });
    });
  }

}
