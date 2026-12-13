import { Component, inject, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonBreadcrumb, IonCol, IonContent, IonGrid, IonHeader, IonItem, IonLabel, IonRow, IonTitle, IonToolbar } from '@ionic/angular';
import { BreadcrumbsComponent } from '../../../components/breadcrumbs/breadcrumbs.component';
import { RouterLink } from '@angular/router';
import { NotificationService } from '../../../services/notification.service';

@Component({
  selector: 'app-notification-show',
  templateUrl: './notification-show.page.html',
  styleUrls: ['./notification-show.page.scss'],
  imports: [
    IonContent, IonGrid, IonRow, IonCol, IonItem, IonLabel, IonHeader, 
    IonTitle, IonToolbar, CommonModule, FormsModule, BreadcrumbsComponent, 
    IonBreadcrumb, RouterLink, 
  ]
})
export class NotificationShowPage implements OnInit {
  private notificationServ = inject(NotificationService);
  notification = signal<any>(null);
  constructor() { }

  ngOnInit() {
  }

}
