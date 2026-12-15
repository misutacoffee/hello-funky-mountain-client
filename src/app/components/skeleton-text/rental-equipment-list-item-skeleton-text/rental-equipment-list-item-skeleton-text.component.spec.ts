import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RentalEquipmentListItemSkeletonTextComponent } from './rental-equipment-list-item-skeleton-text.component';

describe('RentalEquipmentListItemSkeletonTextComponent', () => {
  let component: RentalEquipmentListItemSkeletonTextComponent;
  let fixture: ComponentFixture<RentalEquipmentListItemSkeletonTextComponent>;

  beforeEach(() => {
    fixture = TestBed.createComponent(RentalEquipmentListItemSkeletonTextComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
