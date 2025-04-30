import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EntrySettingsComponent } from './entry-settings.component';

describe('EntrySettingsComponent', () => {
  let component: EntrySettingsComponent;
  let fixture: ComponentFixture<EntrySettingsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EntrySettingsComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(EntrySettingsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
