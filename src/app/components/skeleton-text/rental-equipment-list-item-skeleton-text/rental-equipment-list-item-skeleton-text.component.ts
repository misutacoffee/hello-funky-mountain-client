import { Component, input, OnInit } from '@angular/core';
import { IonButton, IonButtons, IonItem, IonLabel, IonSkeletonText, IonText } from '@ionic/angular';

@Component({
  selector: 'app-rental-equipment-list-item-skeleton-text',
  templateUrl: './rental-equipment-list-item-skeleton-text.component.html',
  styleUrls: ['./rental-equipment-list-item-skeleton-text.component.scss'],
  imports: [
    IonItem, IonLabel, IonButtons, IonButton, IonText, IonSkeletonText, 
  ],
})
export class RentalEquipmentListItemSkeletonTextComponent  implements OnInit {
  iterations = input<any>(3);
  constructor() { }

  ngOnInit() {}

}
