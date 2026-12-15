import { Component, input, OnInit } from '@angular/core';
import { IonButton, IonButtons, IonItem, IonLabel, IonSkeletonText, IonText } from '@ionic/angular';

@Component({
  selector: 'app-rental-list-item-skeleton-text',
  templateUrl: './rental-list-item-skeleton-text.component.html',
  styleUrls: ['./rental-list-item-skeleton-text.component.scss'],
  imports: [
    IonItem, IonLabel, IonButtons, IonButton, IonText, IonSkeletonText, 
  ],
})
export class RentalListItemSkeletonTextComponent  implements OnInit {
  iterations = input<any>(3);
  constructor() { }

  ngOnInit() {}

}
