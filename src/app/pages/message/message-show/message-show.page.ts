import { Component, inject, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonBreadcrumb, IonCol, IonContent, IonGrid, IonHeader, IonItem, IonLabel, IonRow, IonTitle, IonToolbar } from '@ionic/angular';
import { BreadcrumbsComponent } from '../../../components/breadcrumbs/breadcrumbs.component';
import { RouterLink } from '@angular/router';
import { MessageService } from '../../../services/message.service';

@Component({
  selector: 'app-message-show',
  templateUrl: './message-show.page.html',
  styleUrls: ['./message-show.page.scss'],
  imports: [
    IonContent, IonGrid, IonRow, IonCol, IonItem, IonLabel, IonHeader, 
    IonTitle, IonToolbar, CommonModule, FormsModule, BreadcrumbsComponent, 
    IonBreadcrumb, RouterLink, 
  ]
})
export class MessageShowPage implements OnInit {
  private messageServ = inject(MessageService);
  message = signal<any>(null);
  constructor() { }

  ngOnInit() {
  }

}
