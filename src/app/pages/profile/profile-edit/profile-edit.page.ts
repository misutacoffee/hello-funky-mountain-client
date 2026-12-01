import { Component, OnInit, inject, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonContent, IonTitle, IonGrid, IonRow, IonCol, IonBreadcrumb, IonItem, IonLabel, IonButtons, IonButton, IonCard, IonCardHeader, IonCardTitle, IonCardSubtitle, IonCardContent } from '@ionic/angular';
import { AuthService } from '../../../services/auth.service';
import { RouterLink } from '@angular/router';
import { BreadcrumbsComponent } from '../../../components/breadcrumbs/breadcrumbs.component';
import { CaretDownPopoverComponent } from '../../../components/caret-down-popover/caret-down-popover.component';

@Component({
  selector: 'app-profile-edit',
  templateUrl: './profile-edit.page.html',
  styleUrls: ['./profile-edit.page.scss'],
  imports: [
    IonContent, IonTitle, IonGrid, IonRow, IonCol, IonBreadcrumb, 
    IonItem, IonLabel, IonButtons, IonButton, IonCard, IonCardHeader, 
    IonCardTitle, IonCardSubtitle, IonCardContent, CommonModule, 
    FormsModule, BreadcrumbsComponent, RouterLink, CaretDownPopoverComponent, 
  ]
})
export class ProfileEditPage implements OnInit {
  private authServ = inject(AuthService);
  user = computed(() => this.authServ.user());

  constructor() { }

  ngOnInit() {
  }

  async logout(){

  }

}
