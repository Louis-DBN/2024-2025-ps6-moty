import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ColorSlotComponent } from './color-slot.component';

describe('ColorSlotComponent', () => {
  let component: ColorSlotComponent;
  let fixture: ComponentFixture<ColorSlotComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ColorSlotComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(ColorSlotComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
