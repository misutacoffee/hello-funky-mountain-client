import { Component, OnInit, inject, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormGroup, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { IonContent, IonTitle, IonGrid, IonRow, IonCol, IonBreadcrumb, IonItem, IonLabel, IonButtons, IonButton, IonCard, IonCardHeader, IonCardTitle, IonCardSubtitle, IonCardContent, IonList, IonInput, IonToolbar } from '@ionic/angular';
import { AuthService } from '../../../services/auth.service';
import { RouterLink } from '@angular/router';
import { BreadcrumbsComponent } from '../../../components/breadcrumbs/breadcrumbs.component';
import { CaretDownPopoverComponent } from '../../../components/caret-down-popover/caret-down-popover.component';
import { UserService } from '../../../services/user.service';
import { NavService } from '../../../services/nav.service';

@Component({
  selector: 'app-profile-edit',
  templateUrl: './profile-edit.page.html',
  styleUrls: ['./profile-edit.page.scss'],
  imports: [
    IonContent, IonTitle, IonGrid, IonRow, IonCol, IonBreadcrumb, 
    IonItem, IonLabel, IonButtons, IonButton, IonCard, IonCardHeader, 
    IonCardTitle, IonCardSubtitle, IonCardContent, CommonModule, 
    FormsModule, BreadcrumbsComponent, RouterLink, CaretDownPopoverComponent, 
    ReactiveFormsModule, IonList, IonInput, IonToolbar, 
  ]
})
export class ProfileEditPage implements OnInit {
  private authServ = inject(AuthService);
  private userServ = inject(UserService);
  private navServ = inject(NavService);
  user = computed(() => this.authServ.user());
  form = computed<FormGroup>(() => this.userServ.buildForm(this.user()));
  constructor() { }

  ngOnInit() {
  }

  onSubmit(){
    
  }

  cancel(){
    this.navServ.back();
  }

  async logout(){

  }

}
