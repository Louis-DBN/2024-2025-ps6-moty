import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LineSpaceSliderComponent } from './line-space-slider.component';

describe('LineSpaceSliderComponent', () => {
  let component: LineSpaceSliderComponent;
  let fixture: ComponentFixture<LineSpaceSliderComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LineSpaceSliderComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(LineSpaceSliderComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
