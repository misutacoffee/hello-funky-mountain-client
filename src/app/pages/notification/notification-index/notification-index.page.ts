import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonBreadcrumb, IonCol, IonContent, IonGrid, IonHeader, IonInfiniteScroll, IonInfiniteScrollContent, IonItem, IonLabel, IonRow, IonTitle, IonToolbar } from '@ionic/angular';
import { BreadcrumbsComponent } from '../../../components/breadcrumbs/breadcrumbs.component';
import { RouterLink } from '@angular/router';
import { NotificationListItemSkeletonTextComponent } from '../../../components/skeleton-text/notification-list-item-skeleton-text/notification-list-item-skeleton-text.component';

@Component({
  selector: 'app-notification-index',
  templateUrl: './notification-index.page.html',
  styleUrls: ['./notification-index.page.scss'],
  imports: [
    IonContent, IonGrid, IonRow, IonCol, IonItem, IonLabel, IonHeader, 
    IonTitle, IonToolbar, CommonModule, FormsModule, BreadcrumbsComponent, 
    IonBreadcrumb, RouterLink, NotificationListItemSkeletonTextComponent, 
    IonInfiniteScroll, IonInfiniteScrollContent, 
  ]
})
export class NotificationIndexPage implements OnInit {

  constructor() { }

  ngOnInit() {
  }

}
