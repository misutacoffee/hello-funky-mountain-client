import { Component, computed, inject, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonBreadcrumb, IonButton, IonButtons, IonCard, IonCardContent, IonCardHeader, IonCardSubtitle, IonCardTitle, IonCol, IonContent, IonGrid, IonHeader, IonIcon, IonInfiniteScroll, IonInfiniteScrollContent, IonItem, IonLabel, IonList, IonRow, IonText, IonTitle, IonToolbar } from '@ionic/angular';
import { BreadcrumbsComponent } from '../../../components/breadcrumbs/breadcrumbs.component';
import { RouterLink } from '@angular/router';
import { MessageListItemSkeletonTextComponent } from '../../../components/skeleton-text/message-list-item-skeleton-text/message-list-item-skeleton-text.component';
import { MessageService } from '../../../services/message.service';
import { AlertService } from '../../../services/alert.service';
import { ToastService } from '../../../services/toast.service';
import { EllipsisVerticalPopoverComponent } from '../../../components/ellipsis-vertical-popover/ellipsis-vertical-popover.component';
import { addIcons } from 'ionicons';
import { chevronForwardOutline } from 'ionicons/icons';

@Component({
  selector: 'app-message-index',
  templateUrl: './message-index.page.html',
  styleUrls: ['./message-index.page.scss'],
  imports: [
    IonContent, IonGrid, IonRow, IonCol, IonItem, IonLabel, IonHeader, 
    IonTitle, IonToolbar, CommonModule, FormsModule, BreadcrumbsComponent, 
    IonBreadcrumb, RouterLink, MessageListItemSkeletonTextComponent, 
    IonInfiniteScrollContent, IonInfiniteScroll, IonCard, IonCardHeader, IonCardTitle, 
    IonCardSubtitle, IonCardContent, IonList, IonButtons, IonButton, EllipsisVerticalPopoverComponent, 
    MessageListItemSkeletonTextComponent, IonText, IonIcon, 
  ]
})
export class MessageIndexPage implements OnInit {
  private messageServ = inject(MessageService);
  private alert = inject(AlertService);
  private toast = inject(ToastService);
  data = signal<any>(null);
  messages = computed(() => this.data()?.messages);
  isLoading = signal<boolean>(true);
  constructor() { 
    addIcons({chevronForwardOutline});
  }

  ngOnInit() {
  }

  async ionViewWillEnter(){
    this.isLoading.set(true);
    const data = await this.messageServ.index();
    this.data.set(data);
    this.isLoading.set(false);
  }

  async delete(message:any){
    const ok:any = await this.alert.present(`Delete Message?`, "Would you like to delete this message? This action can not be undone.");
    if(ok){
      const results:any = await this.messageServ.delete(message?.uuid);
      if(results?.success){
        this.toast.present(results?.message || "Message successfully deleted.");
        this.data.set({...this.data(), messages: this.messages()?.filter((m:any) => m.uuid != message?.uuid)});
      }else{
        this.toast.present(results?.message || "An error has occurred.");
      }
    }
  }

}
