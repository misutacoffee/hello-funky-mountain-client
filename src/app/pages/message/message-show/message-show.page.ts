import { Component, computed, inject, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonBreadcrumb, IonButton, IonButtons, IonCard, IonCardContent, IonCardHeader, IonCardSubtitle, IonCardTitle, IonCol, IonContent, IonGrid, IonHeader, IonItem, IonLabel, IonRow, IonText, IonTitle, IonToolbar } from '@ionic/angular';
import { BreadcrumbsComponent } from '../../../components/breadcrumbs/breadcrumbs.component';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { MessageService } from '../../../services/message.service';
import { CaretDownPopoverComponent } from '../../../components/caret-down-popover/caret-down-popover.component';
import { EllipsisVerticalPopoverComponent } from '../../../components/ellipsis-vertical-popover/ellipsis-vertical-popover.component';
import { AlertService } from '../../../services/alert.service';
import { ToastService } from '../../../services/toast.service';
import { NavService } from '../../../services/nav.service';

@Component({
  selector: 'app-message-show',
  templateUrl: './message-show.page.html',
  styleUrls: ['./message-show.page.scss'],
  imports: [
    IonContent, IonGrid, IonRow, IonCol, IonItem, IonLabel, IonHeader, IonButtons, IonButton, 
    IonTitle, IonToolbar, CommonModule, FormsModule, BreadcrumbsComponent, IonText, 
    IonBreadcrumb, RouterLink, CaretDownPopoverComponent, EllipsisVerticalPopoverComponent, 
    IonCard, IonCardHeader, IonCardTitle, IonCardSubtitle, IonCardContent, 
  ]
})
export class MessageShowPage implements OnInit {
  private activatedRoute = inject(ActivatedRoute);
  private messageServ = inject(MessageService);
  private alert = inject(AlertService);
  private toast = inject(ToastService);
  private navServ = inject(NavService);
  data = signal<any>(null);
  message = computed(() => this.data()?.message);
  constructor() { }

  ngOnInit() {
  }

  async ionViewWillEnter(){
    const uuid:any = this.activatedRoute.snapshot.paramMap.get('uuid');
    const data = await this.messageServ.show(uuid);
    this.data.set(data);
  }

  async delete(message:any){
    const ok:any = await this.alert.present(`Delete Message?`, "Would you like to delete this message? This action can not be undone.");
    if(ok){
      const results:any = await this.messageServ.delete(message?.uuid);
      if(results?.success){
        this.toast.present(results?.message || "Message successfully deleted.");
        this.navServ.back();
      }else{
        this.toast.present("An error has occurred.");
      }
    }
  }

}
