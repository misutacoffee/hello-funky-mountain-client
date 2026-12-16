import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonBreadcrumb, IonCol, IonContent, IonGrid, IonHeader, IonInfiniteScroll, IonInfiniteScrollContent, IonItem, IonLabel, IonRow, IonTitle, IonToolbar } from '@ionic/angular';
import { BreadcrumbsComponent } from '../../../components/breadcrumbs/breadcrumbs.component';
import { RouterLink } from '@angular/router';
import { MessageListItemSkeletonTextComponent } from '../../../components/skeleton-text/message-list-item-skeleton-text/message-list-item-skeleton-text.component';

@Component({
  selector: 'app-message-index',
  templateUrl: './message-index.page.html',
  styleUrls: ['./message-index.page.scss'],
  imports: [
    IonContent, IonGrid, IonRow, IonCol, IonItem, IonLabel, IonHeader, 
    IonTitle, IonToolbar, CommonModule, FormsModule, BreadcrumbsComponent, 
    IonBreadcrumb, RouterLink, MessageListItemSkeletonTextComponent, 
    IonInfiniteScrollContent, IonInfiniteScroll, 
  ]
})
export class MessageIndexPage implements OnInit {

  constructor() { }

  ngOnInit() {
  }

}
