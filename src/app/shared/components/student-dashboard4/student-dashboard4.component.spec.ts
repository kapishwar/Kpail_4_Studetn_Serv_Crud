import { ComponentFixture, TestBed } from '@angular/core/testing';

import { StudentDashboard4Component } from './student-dashboard4.component';

describe('StudentDashboard4Component', () => {
  let component: StudentDashboard4Component;
  let fixture: ComponentFixture<StudentDashboard4Component>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ StudentDashboard4Component ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(StudentDashboard4Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
