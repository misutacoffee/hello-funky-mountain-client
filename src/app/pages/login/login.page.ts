import { Component, OnInit, inject, computed, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { 
  IonContent, IonHeader, IonTitle, IonToolbar, IonGrid, IonRow, IonCol, IonCard, IonCardContent, 
  IonList, IonText, IonLabel, IonInput, IonButtons, IonButton, IonItem,
  IonIcon, IonBreadcrumb, IonCardHeader, IonCardTitle, IonCardSubtitle, IonNote, 
 } from '@ionic/angular';
import { AuthService } from '../../services/auth.service';
import { Router, RouterLink } from '@angular/router';
import { addIcons } from 'ionicons';
import { homeOutline } from 'ionicons/icons';
import { ToastService } from '../../services/toast.service';
import { BreadcrumbsComponent } from '../../components/breadcrumbs/breadcrumbs.component';
import { GuestService } from '../../services/guest.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.page.html',
  styleUrls: ['./login.page.scss'],
  imports: [
    CommonModule, FormsModule, ReactiveFormsModule, RouterLink, BreadcrumbsComponent, IonBreadcrumb,
    IonContent, IonHeader, IonTitle, IonToolbar, IonGrid, IonRow, IonCol, IonCard, IonCardContent, 
    IonList, IonText, IonLabel, IonInput, IonButtons, IonButton, IonItem, IonIcon, 
    IonCardHeader, IonCardTitle, IonCardSubtitle, IonNote, 
  ]
})
export class LoginPage implements OnInit {
  private authServ = inject(AuthService);
  private guestServ = inject(GuestService);
  private toast = inject(ToastService);
  private router = inject(Router);
  form = computed(() => this.authServ.buildLoginForm());
  constructor() { 
    addIcons({homeOutline});
  }

  ngOnInit() {
  }

  async onSubmit(){
    if(this.form()?.valid){
      const credentials:any = this.form()?.value;
      const results:any = await this.authServ.login(credentials);
      if(results?.success){
        this.toast.present(results?.message ?? "Login successful.");
        this.router.navigateByUrl('/');
      }else{
        this.toast.present(results?.message ?? "An error has occurred.");
      }
    }else{
      this.toast.present("Please complete the form to continue.");
    }
  }

  async enterDemoMode(){
    const results:any = await this.guestServ.enterDemoMode();
    if(results?.success){
      this.toast.present(results?.message || "Successfully entered demo mode.");
      this.router.navigateByUrl('/');
    }else{
      this.toast.present(results?.message || "An error has occurred.");
    }
  }

}
