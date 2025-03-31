import { ComponentFixture, TestBed } from '@angular/core/testing';

import { WpmSpeedPickerComponent } from './wpm-speed-picker.component';

describe('WpmSpeedPickerComponent', () => {
  let component: WpmSpeedPickerComponent;
  let fixture: ComponentFixture<WpmSpeedPickerComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [WpmSpeedPickerComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(WpmSpeedPickerComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
