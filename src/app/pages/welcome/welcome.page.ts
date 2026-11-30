import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonBreadcrumb, IonButton, IonButtons, IonCard, IonCardContent, IonCardHeader, IonCardSubtitle, IonCardTitle, IonCol, IonContent, IonGrid, IonIcon, IonItem, IonLabel, IonList, IonNote, IonRow, IonText, IonTitle } from '@ionic/angular';
import { RouterLink } from '@angular/router';
import { BreadcrumbsComponent } from '../../components/breadcrumbs/breadcrumbs.component';
import { addIcons } from 'ionicons';
import { globeOutline, logoGithub, openOutline } from 'ionicons/icons';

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

  constructor() { 
    addIcons({logoGithub, openOutline, globeOutline});
  }

  ngOnInit() {
  }

}
