import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ModelListItemSkeletonTextComponent } from './model-list-item-skeleton-text.component';

describe('ModelListItemSkeletonTextComponent', () => {
  let component: ModelListItemSkeletonTextComponent;
  let fixture: ComponentFixture<ModelListItemSkeletonTextComponent>;

  beforeEach(() => {
    fixture = TestBed.createComponent(ModelListItemSkeletonTextComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
