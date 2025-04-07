import { ComponentFixture, TestBed } from '@angular/core/testing';

import { OpponentSettingsComponent } from './opponent-settings.component';

describe('OpponentSettingsComponent', () => {
  let component: OpponentSettingsComponent;
  let fixture: ComponentFixture<OpponentSettingsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [OpponentSettingsComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(OpponentSettingsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
