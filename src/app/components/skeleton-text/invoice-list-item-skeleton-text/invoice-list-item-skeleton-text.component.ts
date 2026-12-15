import { Component, input, OnInit } from '@angular/core';
import { IonButton, IonButtons, IonItem, IonLabel, IonSkeletonText, IonText } from '@ionic/angular';

@Component({
  selector: 'app-invoice-list-item-skeleton-text',
  templateUrl: './invoice-list-item-skeleton-text.component.html',
  styleUrls: ['./invoice-list-item-skeleton-text.component.scss'],
  imports: [
    IonItem, IonLabel, IonButtons, IonButton, IonText, IonSkeletonText, 
  ],
})
export class InvoiceListItemSkeletonTextComponent  implements OnInit {
  iterations = input<any>(3);
  constructor() { }

  ngOnInit() {}

}
