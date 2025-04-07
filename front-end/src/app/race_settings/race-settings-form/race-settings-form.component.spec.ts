import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RaceSettingsFormComponent } from './race-settings-form.component';

describe('RaceSettingsFormComponent', () => {
  let component: RaceSettingsFormComponent;
  let fixture: ComponentFixture<RaceSettingsFormComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RaceSettingsFormComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(RaceSettingsFormComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
