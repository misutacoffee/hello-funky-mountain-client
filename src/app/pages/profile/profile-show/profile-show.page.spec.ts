import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ProfileShowPage } from './profile-show.page';

describe('ProfileShowPage', () => {
  let component: ProfileShowPage;
  let fixture: ComponentFixture<ProfileShowPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(ProfileShowPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
