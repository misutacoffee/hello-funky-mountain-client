import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RentalCardSkeletonTextComponent } from './rental-card-skeleton-text.component';

describe('RentalCardSkeletonTextComponent', () => {
  let component: RentalCardSkeletonTextComponent;
  let fixture: ComponentFixture<RentalCardSkeletonTextComponent>;

  beforeEach(() => {
    fixture = TestBed.createComponent(RentalCardSkeletonTextComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
