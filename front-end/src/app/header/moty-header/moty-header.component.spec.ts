import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MotyHeaderComponent } from './moty-header.component';

describe('MotyHeaderComponent', () => {
  let component: MotyHeaderComponent;
  let fixture: ComponentFixture<MotyHeaderComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MotyHeaderComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(MotyHeaderComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});