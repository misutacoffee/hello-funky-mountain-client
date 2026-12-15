import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ManufacturerListItemSkeletonTextComponent } from './manufacturer-list-item-skeleton-text.component';

describe('ManufacturerListItemSkeletonTextComponent', () => {
  let component: ManufacturerListItemSkeletonTextComponent;
  let fixture: ComponentFixture<ManufacturerListItemSkeletonTextComponent>;

  beforeEach(() => {
    fixture = TestBed.createComponent(ManufacturerListItemSkeletonTextComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
