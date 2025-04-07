import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FontSizeSliderComponent } from './font-size-slider.component';

describe('FontSizeSliderComponent', () => {
  let component: FontSizeSliderComponent;
  let fixture: ComponentFixture<FontSizeSliderComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FontSizeSliderComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(FontSizeSliderComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
