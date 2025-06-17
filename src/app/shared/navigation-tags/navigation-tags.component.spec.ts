import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NavigationTagsComponent } from './navigation-tags.component';

describe('NavigationTagsComponent', () => {
  let component: NavigationTagsComponent;
  let fixture: ComponentFixture<NavigationTagsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [NavigationTagsComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(NavigationTagsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
