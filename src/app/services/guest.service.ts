import { inject, Service } from '@angular/core';
import { ApiService } from './api.service';

@Service()
export class GuestService {
  private api = inject(ApiService);

  async getHomeData(){
    return new Promise((resolve, reject) => {
      this.api.get('guest/home').subscribe({
        next: (results:any) => {
          resolve(results);
        }, 
        error: (results:any) => {
          reject(results);
        }
      });
    });
  }
}
