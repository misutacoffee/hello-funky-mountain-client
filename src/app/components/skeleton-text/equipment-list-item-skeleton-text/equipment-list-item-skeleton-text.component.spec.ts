import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EquipmentListItemSkeletonTextComponent } from './equipment-list-item-skeleton-text.component';

describe('EquipmentListItemSkeletonTextComponent', () => {
  let component: EquipmentListItemSkeletonTextComponent;
  let fixture: ComponentFixture<EquipmentListItemSkeletonTextComponent>;

  beforeEach(() => {
    fixture = TestBed.createComponent(EquipmentListItemSkeletonTextComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
