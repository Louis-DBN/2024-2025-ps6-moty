import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ErrorSettingsComponent } from './error-settings.component';

describe('ErrorSettingsComponent', () => {
  let component: ErrorSettingsComponent;
  let fixture: ComponentFixture<ErrorSettingsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ErrorSettingsComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(ErrorSettingsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
