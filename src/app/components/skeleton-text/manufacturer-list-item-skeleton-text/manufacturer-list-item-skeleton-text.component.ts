import { Component, input, OnInit } from '@angular/core';
import { IonButton, IonButtons, IonItem, IonLabel, IonSkeletonText, IonText } from '@ionic/angular';

@Component({
  selector: 'app-manufacturer-list-item-skeleton-text',
  templateUrl: './manufacturer-list-item-skeleton-text.component.html',
  styleUrls: ['./manufacturer-list-item-skeleton-text.component.scss'],
  imports: [
    IonItem, IonLabel, IonButtons, IonButton, IonText, IonSkeletonText, 
  ],
})
export class ManufacturerListItemSkeletonTextComponent  implements OnInit {
  iterations = input<any>(3);
  constructor() { }

  ngOnInit() {}

}
