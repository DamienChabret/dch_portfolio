/* tslint:disable:no-unused-variable */
import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { DebugElement } from '@angular/core';

import { ContactComponent } from './contact.component';
import { ContactService } from '@services/contact.service';
import { NoopAnimationsModule } from '@angular/platform-browser/animations';

describe('ContactComponent', () => {
  let component: ContactComponent;
  let fixture: ComponentFixture<ContactComponent>;
  let sendMessage: jasmine.Spy;

  beforeEach(async(() => {
    sendMessage = jasmine.createSpy('sendMessage').and.resolveTo();
    TestBed.configureTestingModule({
      imports: [ ContactComponent, NoopAnimationsModule ],
      providers: [{ provide: ContactService, useValue: { send: sendMessage } }],
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ContactComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should validate the subject field used by the template', () => {
    expect(component.form.controls['subject']).toBeTruthy();
    expect(component.form.controls['object']).toBeUndefined();
  });

  it('should send a valid message and show success', async () => {
    component.form.setValue({
      identity: 'Damien',
      email: 'damien@example.com',
      subject: 'Portfolio',
      message: 'Bonjour, je souhaite vous contacter.',
    });

    await component.onSubmit();

    expect(sendMessage).toHaveBeenCalledWith({
      identity: 'Damien',
      email: 'damien@example.com',
      subject: 'Portfolio',
      message: 'Bonjour, je souhaite vous contacter.',
    });
    expect(component.status()).toBe('success');
  });

  it('should show an error when the message cannot be sent', async () => {
    sendMessage.and.rejectWith(new Error('SMTP unavailable'));
    component.form.setValue({
      identity: 'Damien',
      email: 'damien@example.com',
      subject: 'Portfolio',
      message: 'Bonjour, je souhaite vous contacter.',
    });

    await component.onSubmit();

    expect(component.status()).toBe('error');
  });
});
