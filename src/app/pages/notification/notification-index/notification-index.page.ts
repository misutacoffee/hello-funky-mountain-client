import { Component, computed, inject, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonBreadcrumb, IonButton, IonButtons, IonCard, IonCardContent, IonCardHeader, IonCardSubtitle, IonCardTitle, IonCol, IonContent, IonGrid, IonHeader, IonIcon, IonInfiniteScroll, IonInfiniteScrollContent, IonItem, IonLabel, IonList, IonRow, IonTitle, IonToolbar } from '@ionic/angular';
import { BreadcrumbsComponent } from '../../../components/breadcrumbs/breadcrumbs.component';
import { RouterLink } from '@angular/router';
import { NotificationListItemSkeletonTextComponent } from '../../../components/skeleton-text/notification-list-item-skeleton-text/notification-list-item-skeleton-text.component';
import { NotificationService } from '../../../services/notification.service';
import { addIcons } from 'ionicons';
import { closeOutline } from 'ionicons/icons';
import { ToastService } from '../../../services/toast.service';
import { AlertService } from '../../../services/alert.service';
import { NavService } from '../../../services/nav.service';

@Component({
  selector: 'app-notification-index',
  templateUrl: './notification-index.page.html',
  styleUrls: ['./notification-index.page.scss'],
  imports: [
    IonContent, IonGrid, IonRow, IonCol, IonItem, IonLabel, IonHeader, IonButtons, 
    IonTitle, IonToolbar, CommonModule, FormsModule, BreadcrumbsComponent, IonButton, 
    IonBreadcrumb, RouterLink, NotificationListItemSkeletonTextComponent, IonIcon, 
    IonInfiniteScroll, IonInfiniteScrollContent, IonCard, IonCardContent, 
    IonCardHeader, IonCardTitle, IonCardSubtitle, IonList, NotificationListItemSkeletonTextComponent, 
  ]
})
export class NotificationIndexPage implements OnInit {
  private notificationServ = inject(NotificationService);
  private toast = inject(ToastService);
  private alert = inject(AlertService);
  private navServ = inject(NavService);
  data = signal<any>(null);
  notifications = computed(() => this.data()?.notifications);
  isLoading = signal<boolean>(true);
  constructor() { 
    addIcons({closeOutline})
  }

  ngOnInit() {
  }

  async ionViewWillEnter(){
    this.isLoading.set(true);
    const data = await this.notificationServ.index();
    this.data.set(data);
    this.isLoading.set(false);
  }

  async dismissNotification(data:any){
    const form = this.notificationServ.buildForm(data)?.value;
    const date = new Date().toISOString();
    const notification = {...form, dismissed_date: date};
    const results:any = await this.notificationServ.update(notification);
    if(results?.success){
      this.toast.present("Notification successfully dismissed.");
        this.data.set({...this.data, notifications: this.notifications()?.filter((n:any) => n.uuid != notification.uuid)});
    }else{
      this.toast.present(results?.message || "An error has occurred.");
    }
  }

  async dismissAllNotifications(){
    const ok:any = await this.alert.present(
      "Dismiss All Notifications", 
      "Are you sure you want to dismiss all notifications? This action can not be undone."
    );
    if(ok){
      const results:any = await this.notificationServ.dismissAllNotifications();
      if(results?.success){
        this.toast.present(results?.message || "All notifications successfully dismissed.");
        this.data.set({...this.data, notifications: []});
        this.navServ.back();
      }
    }
  }

}
