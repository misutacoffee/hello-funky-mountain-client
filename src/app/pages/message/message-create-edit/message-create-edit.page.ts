import { Component, inject, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonBreadcrumb, IonCol, IonContent, IonGrid, IonHeader, IonItem, IonLabel, IonRow, IonTitle, IonToolbar } from '@ionic/angular';
import { BreadcrumbsComponent } from '../../../components/breadcrumbs/breadcrumbs.component';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { MessageService } from '../../../services/message.service';

@Component({
  selector: 'app-message-create-edit',
  templateUrl: './message-create-edit.page.html',
  styleUrls: ['./message-create-edit.page.scss'],
  imports: [
    IonContent, IonGrid, IonRow, IonCol, IonItem, IonLabel, IonHeader, 
    IonTitle, IonToolbar, CommonModule, FormsModule, BreadcrumbsComponent, 
    IonBreadcrumb, RouterLink, 
  ]
})
export class MessageCreateEditPage implements OnInit {
  private activatedRoute = inject(ActivatedRoute);
  private messageServ = inject(MessageService);
  uuid:any;
  message = signal<any>(null);
  constructor() { }

  ngOnInit() {
  }

  async ionViewWillEnter(){
    this.uuid = this.activatedRoute.snapshot.paramMap.get('uuid');
    if(this.uuid){
      // edit 
    }else{
      // create 
    }
  }

}
