import { Component, input, OnInit } from '@angular/core';
import { IonButton, IonButtons, IonCard, IonCardContent, IonCardHeader, IonCardSubtitle, IonCardTitle, IonItem, IonLabel, IonList, IonSkeletonText, IonText } from '@ionic/angular';
import { EllipsisVerticalPopoverComponent } from '../../ellipsis-vertical-popover/ellipsis-vertical-popover.component';

@Component({
  selector: 'app-rental-card-skeleton-text',
  templateUrl: './rental-card-skeleton-text.component.html',
  styleUrls: ['./rental-card-skeleton-text.component.scss'],
  imports: [
    IonCard, IonCardTitle, IonCardHeader, IonCardSubtitle, IonCardContent, IonSkeletonText, 
    IonList, IonItem, IonLabel, IonButtons, IonButton, IonText, EllipsisVerticalPopoverComponent, 
  ],
})
export class RentalCardSkeletonTextComponent  implements OnInit {
  iterations = input<any>(3);
  constructor() { 
  }

  ngOnInit() {}

}
