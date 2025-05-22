import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DictationSlotComponent } from './dictation-slot.component';

describe('DictationSlotComponent', () => {
  let component: DictationSlotComponent;
  let fixture: ComponentFixture<DictationSlotComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DictationSlotComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(DictationSlotComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
