import { Service, inject } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { v4 as uuid } from 'uuid';
import { ApiService } from './api.service';
import { Message } from '../interfaces/message';

@Service()
export class MessageService {
  private apiServ = inject(ApiService);

  filterMessages(messages:any, filterOptions:any){
    let filtered:any = messages?.sort((a:Message, b:Message) => a.name?.localeCompare(b.name));
    if(filterOptions?.activeOnly){
      filtered = filtered?.filter((message:any) => message?.is_active);
    }
    return filtered
  }

  createNew(){
    return {
      name: '',
      description: '',
      note: '',
      is_active: '',
      uuid: uuid(), 
    }
  }

  buildForm(message:any = null){
    return new FormGroup({
      name: new FormControl(message?.name || '', [Validators.required]),
      description: new FormControl(message?.description || ''),
      note: new FormControl(message?.note || ''),
      is_active: new FormControl(message?.is_active || true, [Validators.required]),
      uuid: new FormControl(message?.uuid || '', [Validators.required]),
    }); 
  }

  async index() {
    return new Promise((resolve, reject) => {
      this.apiServ.get('messages').subscribe({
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
      this.apiServ.get(`messages/${uuid}`).subscribe({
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
      this.apiServ.get('messages/create').subscribe({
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
      this.apiServ.get(`messages/${uuid}/edit`).subscribe({
        next: (results:any) => {
          resolve(results);
        }, 
        error: (error:any) => {
          reject(error);
        }
      });
    });
  }

  async store(message:any){
    return new Promise((resolve, reject) => {
      this.apiServ.post('messages', message).subscribe({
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

  async update(message:any){
    return new Promise((resolve, reject) => {
      this.apiServ.put(`messages/${message.uuid}`, message).subscribe({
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
      this.apiServ.delete(`messages/${uuid}`).subscribe({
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
