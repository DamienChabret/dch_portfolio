import { Component, inject, signal } from '@angular/core';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatButtonModule } from '@angular/material/button';
import { FormsModule, FormGroup, FormControl, Validators, ReactiveFormsModule, } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { MatInputModule } from '@angular/material/input';
import { ContactService } from '@services/contact.service';

@Component({
  selector: 'app-contact',
  templateUrl: './contact.component.html',
  styleUrls: ['./contact.component.css'],
  standalone: true,
  imports: [ MatFormFieldModule, MatButtonModule, FormsModule, CommonModule, ReactiveFormsModule , MatInputModule]
})
export class ContactComponent {
  private readonly contactService = inject(ContactService);

  public form : FormGroup = new FormGroup({
    identity: new FormControl('', [Validators.required, Validators.minLength(2), Validators.maxLength(100)]),
    email: new FormControl('', [Validators.required, Validators.email, Validators.maxLength(254)]),
    subject: new FormControl('', [Validators.required, Validators.minLength(3), Validators.maxLength(150)]),
    message: new FormControl('', [Validators.required, Validators.minLength(10), Validators.maxLength(5000)])
  });

  public isSending = signal(false);
  public status = signal<'idle' | 'success' | 'error'>('idle');

  public async onSubmit(): Promise<void> {
    if (this.form.invalid || this.isSending()) {
      this.form.markAllAsTouched();
      return;
    }

    this.isSending.set(true);
    this.status.set('idle');
    try {
      await this.contactService.send(this.form.getRawValue());
      this.status.set('success');
      this.form.reset();
    } catch {
      this.status.set('error');
    } finally {
      this.isSending.set(false);
    }
  }
}
