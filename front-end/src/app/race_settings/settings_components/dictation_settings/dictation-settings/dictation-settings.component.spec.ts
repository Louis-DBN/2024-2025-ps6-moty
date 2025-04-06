import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DictationSettingsComponent } from './dictation-settings.component';

describe('DictationSettingsComponent', () => {
  let component: DictationSettingsComponent;
  let fixture: ComponentFixture<DictationSettingsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DictationSettingsComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(DictationSettingsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
