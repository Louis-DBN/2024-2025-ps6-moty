import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RacetrackComponent } from './racetrack.component';

describe('RacetrackComponent', () => {
  let component: RacetrackComponent;
  let fixture: ComponentFixture<RacetrackComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RacetrackComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(RacetrackComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
