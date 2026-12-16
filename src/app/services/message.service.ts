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
      message: '',
      sent_date: '',
      read_date: '',
      archived_date: '',
      deleted_date: '',
      marked_as_read: '',
      sent_by_uuid: '',
      sent_to_uuid: '',
      uuid: uuid(), 
    }
  }

  buildForm(message:any = null){
    return new FormGroup({
      message: new FormControl(message?.message, [Validators.required]),
      sent_date: new FormControl(message?.sent_date),
      read_date: new FormControl(message?.read_date),
      archived_date: new FormControl(message?.archived_date),
      deleted_date: new FormControl(message?.deleted_date),
      marked_as_read: new FormControl(message?.marked_as_read),
      sent_by_uuid: new FormControl(message?.sent_by_uuid, [Validators.required]),
      sent_to_uuid: new FormControl(message?.sent_to_uuid, [Validators.required]),
      uuid: new FormControl(message?.uuid, [Validators.required]),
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
