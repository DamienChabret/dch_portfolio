/* tslint:disable:no-unused-variable */
import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { DebugElement } from '@angular/core';

import { SettingsRouteComponent } from './settings-route.component';

describe('SettingsRouteComponent', () => {
  let component: SettingsRouteComponent;
  let fixture: ComponentFixture<SettingsRouteComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      imports: [ SettingsRouteComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(SettingsRouteComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
