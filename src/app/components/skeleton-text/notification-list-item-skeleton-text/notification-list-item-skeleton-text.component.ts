import { Component, input, OnInit } from '@angular/core';
import { IonButton, IonButtons, IonItem, IonLabel, IonSkeletonText, IonText } from '@ionic/angular';

@Component({
  selector: 'app-notification-list-item-skeleton-text',
  templateUrl: './notification-list-item-skeleton-text.component.html',
  styleUrls: ['./notification-list-item-skeleton-text.component.scss'],
  imports: [
    IonItem, IonLabel, IonButtons, IonButton, IonText, IonSkeletonText, 
  ],
})
export class NotificationListItemSkeletonTextComponent  implements OnInit {
  iterations = input<any>(3);
  constructor() { }

  ngOnInit() {}

}
