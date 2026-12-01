import { inject, Service } from '@angular/core';
import { ApiService } from './api.service';
import { AuthService } from './auth.service';

@Service()
export class GuestService {
  private api = inject(ApiService);
  private authServ = inject(AuthService);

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

  async enterDemoMode(){
    return new Promise((resolve, reject) => {
      this.api.get('guest/enter-demo-mode').subscribe({
        next: (results:any) => {
          const user = results?.user;
          const token = results?.token;
          this.authServ.setAuth(token, user);
          resolve(results);
        }, 
        error: (results:any) => {
          reject(results);
        }
      });
    });
  }

}
