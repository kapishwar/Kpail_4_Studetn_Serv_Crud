import { ComponentFixture, TestBed } from '@angular/core/testing';

import { StudentTable4Component } from './student-table4.component';

describe('StudentTable4Component', () => {
  let component: StudentTable4Component;
  let fixture: ComponentFixture<StudentTable4Component>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ StudentTable4Component ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(StudentTable4Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
