import { ComponentFixture, TestBed } from '@angular/core/testing';

import { InvoiceListItemSkeletonTextComponent } from './invoice-list-item-skeleton-text.component';

describe('InvoiceListItemSkeletonTextComponent', () => {
  let component: InvoiceListItemSkeletonTextComponent;
  let fixture: ComponentFixture<InvoiceListItemSkeletonTextComponent>;

  beforeEach(() => {
    fixture = TestBed.createComponent(InvoiceListItemSkeletonTextComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
