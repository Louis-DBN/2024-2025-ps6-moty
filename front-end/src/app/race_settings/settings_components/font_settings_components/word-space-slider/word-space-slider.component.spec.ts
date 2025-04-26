import { ComponentFixture, TestBed } from '@angular/core/testing';

import { WordSpaceSliderComponent } from './word-space-slider.component';

describe('WordSpaceSliderComponent', () => {
  let component: WordSpaceSliderComponent;
  let fixture: ComponentFixture<WordSpaceSliderComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [WordSpaceSliderComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(WordSpaceSliderComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
