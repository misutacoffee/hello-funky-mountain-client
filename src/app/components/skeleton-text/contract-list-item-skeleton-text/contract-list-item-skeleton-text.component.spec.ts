import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ContractListItemSkeletonTextComponent } from './contract-list-item-skeleton-text.component';

describe('ContractListItemSkeletonTextComponent', () => {
  let component: ContractListItemSkeletonTextComponent;
  let fixture: ComponentFixture<ContractListItemSkeletonTextComponent>;

  beforeEach(() => {
    fixture = TestBed.createComponent(ContractListItemSkeletonTextComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
