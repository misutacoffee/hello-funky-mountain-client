import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MessageListItemSkeletonTextComponent } from './message-list-item-skeleton-text.component';

describe('MessageListItemSkeletonTextComponent', () => {
  let component: MessageListItemSkeletonTextComponent;
  let fixture: ComponentFixture<MessageListItemSkeletonTextComponent>;

  beforeEach(() => {
    fixture = TestBed.createComponent(MessageListItemSkeletonTextComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
