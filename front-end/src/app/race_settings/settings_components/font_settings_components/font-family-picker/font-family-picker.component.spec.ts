import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FontFamilyPickerComponent } from './font-family-picker.component';

describe('FontFamillySettingsComponent', () => {
  let component: FontFamilyPickerComponent;
  let fixture: ComponentFixture<FontFamilyPickerComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FontFamilyPickerComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(FontFamilyPickerComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
