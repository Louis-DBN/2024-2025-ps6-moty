import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DictationSelectorComponent } from './dictation-selector.component';

describe('DictationSelectorComponent', () => {
  let component: DictationSelectorComponent;
  let fixture: ComponentFixture<DictationSelectorComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DictationSelectorComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(DictationSelectorComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
