import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FeaturedTalksComponent } from './featured-talks.component';

describe('FeaturedTalksComponent', () => {
  let component: FeaturedTalksComponent;
  let fixture: ComponentFixture<FeaturedTalksComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FeaturedTalksComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FeaturedTalksComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
