import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CustomDictationPickerComponent } from './custom-dictation-picker.component';

describe('CustomDictationPickerComponent', () => {
  let component: CustomDictationPickerComponent;
  let fixture: ComponentFixture<CustomDictationPickerComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CustomDictationPickerComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(CustomDictationPickerComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
