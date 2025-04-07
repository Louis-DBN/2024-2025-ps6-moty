import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FontSpaceSliderComponent } from './font-space-slider.component';

describe('FontSpaceSliderComponent', () => {
  let component: FontSpaceSliderComponent;
  let fixture: ComponentFixture<FontSpaceSliderComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FontSpaceSliderComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(FontSpaceSliderComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
