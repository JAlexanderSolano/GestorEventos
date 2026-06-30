import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SwalMessageComponent } from './swal-message.component';

describe('SwalMessageComponent', () => {
  let component: SwalMessageComponent;
  let fixture: ComponentFixture<SwalMessageComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [SwalMessageComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SwalMessageComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
