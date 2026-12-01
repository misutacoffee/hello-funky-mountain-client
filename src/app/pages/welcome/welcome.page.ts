import { Component, inject, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonBreadcrumb, IonButton, IonButtons, IonCard, IonCardContent, IonCardHeader, IonCardSubtitle, IonCardTitle, IonCol, IonContent, IonGrid, IonIcon, IonItem, IonLabel, IonList, IonNote, IonRow, IonText, IonTitle } from '@ionic/angular';
import { RouterLink } from '@angular/router';
import { BreadcrumbsComponent } from '../../components/breadcrumbs/breadcrumbs.component';
import { addIcons } from 'ionicons';
import { globeOutline, logoGithub, openOutline } from 'ionicons/icons';
import { GuestService } from '../../services/guest.service';
import { ToastService } from '../../services/toast.service';
import { NavService } from '../../services/nav.service';

@Component({
  selector: 'app-welcome',
  templateUrl: './welcome.page.html',
  styleUrls: ['./welcome.page.scss'],
  imports: [
    IonContent, IonGrid, IonRow, IonCol, IonText, IonNote, 
    IonItem, IonLabel, IonCard, IonCardContent, IonList, IonButton, 
    RouterLink, IonBreadcrumb, BreadcrumbsComponent, IonButtons, 
    IonTitle, CommonModule, FormsModule, IonIcon, IonCardHeader, 
    IonCardTitle, IonCardSubtitle, 
  ]
})
export class WelcomePage implements OnInit {
  private guestServ = inject(GuestService);
  private toast = inject(ToastService);
  private router = inject(Router);
  private navServ = inject(NavService);

  constructor() { 
    addIcons({logoGithub, openOutline, globeOutline});
  }

  ngOnInit() {
  }

  async enterDemoMode(){
    const results:any = await this.guestServ.enterDemoMode();
    if(results?.success){
      this.toast.present(results?.message || "Successfully entered demo mode.");
      this.navServ.back();
    }else{
      this.toast.present(results?.message || "An error has occurred.");
    }
  }

}
