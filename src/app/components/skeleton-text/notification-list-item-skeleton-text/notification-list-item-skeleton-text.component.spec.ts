import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NotificationListItemSkeletonTextComponent } from './notification-list-item-skeleton-text.component';

describe('NotificationListItemSkeletonTextComponent', () => {
  let component: NotificationListItemSkeletonTextComponent;
  let fixture: ComponentFixture<NotificationListItemSkeletonTextComponent>;

  beforeEach(() => {
    fixture = TestBed.createComponent(NotificationListItemSkeletonTextComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
