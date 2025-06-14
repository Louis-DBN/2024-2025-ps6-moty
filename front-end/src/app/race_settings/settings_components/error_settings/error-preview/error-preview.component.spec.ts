import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ErrorPreviewComponent } from './error-preview.component';

describe('ErrorPreviewComponent', () => {
  let component: ErrorPreviewComponent;
  let fixture: ComponentFixture<ErrorPreviewComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ErrorPreviewComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(ErrorPreviewComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
