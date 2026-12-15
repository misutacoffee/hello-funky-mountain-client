import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RentalListItemSkeletonTextComponent } from './rental-list-item-skeleton-text.component';

describe('RentalListItemSkeletonTextComponent', () => {
  let component: RentalListItemSkeletonTextComponent;
  let fixture: ComponentFixture<RentalListItemSkeletonTextComponent>;

  beforeEach(() => {
    fixture = TestBed.createComponent(RentalListItemSkeletonTextComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
