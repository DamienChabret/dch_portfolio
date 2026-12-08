import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { DialogRef } from '@angular/cdk/dialog';

import { AddCareerComponent } from './addCareer.component';

describe('AddCareerComponent', () => {
  let component: AddCareerComponent;
  let fixture: ComponentFixture<AddCareerComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      imports: [ AddCareerComponent ],
      providers: [{ provide: DialogRef, useValue: { close: jasmine.createSpy('close') } }],
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(AddCareerComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
