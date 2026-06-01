import { ComponentFixture, TestBed } from '@angular/core/testing';

import { StudentForm4Component } from './student-form4.component';

describe('StudentForm4Component', () => {
  let component: StudentForm4Component;
  let fixture: ComponentFixture<StudentForm4Component>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ StudentForm4Component ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(StudentForm4Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
