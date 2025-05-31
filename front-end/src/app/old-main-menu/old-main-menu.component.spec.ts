import { ComponentFixture, TestBed } from '@angular/core/testing';

import { OldMainMenuComponent } from './old-main-menu.component';

describe('MainMenuComponent', () => {
  let component: OldMainMenuComponent;
  let fixture: ComponentFixture<OldMainMenuComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [OldMainMenuComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(OldMainMenuComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
