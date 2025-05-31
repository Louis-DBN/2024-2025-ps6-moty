import { ComponentFixture, TestBed } from '@angular/core/testing';

import { WpmVisualizerComponent } from './wpm-visualizer.component';

describe('WpmVisualizerComponent', () => {
  let component: WpmVisualizerComponent;
  let fixture: ComponentFixture<WpmVisualizerComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [WpmVisualizerComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(WpmVisualizerComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
