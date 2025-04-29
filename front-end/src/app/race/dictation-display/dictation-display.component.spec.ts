import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DictationDisplayComponent } from './dictation-display.component';

describe('DictationDisplayComponent', () => {
  let component: DictationDisplayComponent;
  let fixture: ComponentFixture<DictationDisplayComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DictationDisplayComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(DictationDisplayComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
