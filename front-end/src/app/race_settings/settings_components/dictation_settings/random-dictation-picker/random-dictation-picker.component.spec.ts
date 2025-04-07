import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RandomDictationPickerComponent } from './random-dictation-picker.component';

describe('RandomDictationPickerComponent', () => {
  let component: RandomDictationPickerComponent;
  let fixture: ComponentFixture<RandomDictationPickerComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RandomDictationPickerComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(RandomDictationPickerComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
