import { Component, input, OnInit } from '@angular/core';
import { IonButton, IonButtons, IonItem, IonLabel, IonSkeletonText, IonText } from '@ionic/angular';

@Component({
  selector: 'app-equipment-list-item-skeleton-text',
  templateUrl: './equipment-list-item-skeleton-text.component.html',
  styleUrls: ['./equipment-list-item-skeleton-text.component.scss'],
  imports: [
    IonItem, IonLabel, IonSkeletonText, IonText, IonButtons, IonButton, 
  ],
})
export class EquipmentListItemSkeletonTextComponent  implements OnInit {
  iterations = input<any>(3);
  constructor() { }

  ngOnInit() {}

}
