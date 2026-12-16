import { Component, computed, inject, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonBreadcrumb, IonButton, IonButtons, IonCard, IonCardContent, IonCardHeader, IonCardSubtitle, IonCardTitle, IonCol, IonContent, IonGrid, IonHeader, IonItem, IonLabel, IonRow, IonTitle, IonToolbar } from '@ionic/angular';
import { BreadcrumbsComponent } from '../../../components/breadcrumbs/breadcrumbs.component';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { NotificationService } from '../../../services/notification.service';

@Component({
  selector: 'app-notification-show',
  templateUrl: './notification-show.page.html',
  styleUrls: ['./notification-show.page.scss'],
  imports: [
    IonContent, IonGrid, IonRow, IonCol, IonItem, IonLabel, IonHeader, 
    IonTitle, IonToolbar, CommonModule, FormsModule, BreadcrumbsComponent, 
    IonBreadcrumb, RouterLink, IonCard, IonCardHeader, IonCardTitle, IonCardSubtitle, 
    IonCardContent, IonButtons, IonButton, 
  ]
})
export class NotificationShowPage implements OnInit {
  private activatedRoute = inject(ActivatedRoute);
  private notificationServ = inject(NotificationService);
  data = signal<any>(null);
  notification = computed(() => this.data()?.notification);
  constructor() { }

  ngOnInit() {
  }

  async ionViewWillEnter(){
    const uuid:string = this.activatedRoute.snapshot.paramMap.get('uuid') as unknown as string;
    const data = await this.notificationServ.show(uuid);
    this.data.set(data);
  }

  dismissNotification(notification:any){
    
  }

}
