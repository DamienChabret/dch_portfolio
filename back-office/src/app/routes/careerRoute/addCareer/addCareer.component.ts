import { Component, inject } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { DIALOG_DATA, DialogRef } from '@angular/cdk/dialog';
import { Career } from 'app/shared/models/Career';
import { CareerContext } from 'app/shared/models/CareerContext';
import { CareerService } from 'app/core/services/CareerService';
import { NotificationService } from '@utils/NotificationManager';

@Component({
  selector: 'app-add-career',
  templateUrl: './addCareer.component.html',
  standalone: true,
  imports: [ReactiveFormsModule],
})
export class AddCareerComponent {
  private dialogRef = inject(DialogRef<Career | undefined>);
  private readonly existingCareer = inject(DIALOG_DATA, { optional: true }) as Career | null;
  private careerService = inject(CareerService);
  private notificationService = inject(NotificationService);

  public careerContextList = Object.values(CareerContext);
  public isEditing = !!this.existingCareer;

  public careerForm = new FormGroup({
    name: new FormControl(this.existingCareer?.name ?? '', { nonNullable: true, validators: [Validators.required, Validators.maxLength(25)] }),
    place: new FormControl(this.existingCareer?.place ?? '', { nonNullable: true, validators: [Validators.required, Validators.maxLength(250)] }),
    description: new FormControl(this.existingCareer?.description ?? '', { nonNullable: true, validators: [Validators.required, Validators.maxLength(1000)] }),
    beginDate: new FormControl(this.toDateInputValue(this.existingCareer?.beginDate ?? new Date()), {
      nonNullable: true,
      validators: [Validators.required],
    }),
    endDate: new FormControl(this.existingCareer?.endDate ? this.toDateInputValue(this.existingCareer.endDate) : ''),
    context: new FormControl(this.existingCareer?.context ?? CareerContext.CDI, { nonNullable: true, validators: [Validators.required] }),
    shortDescription: new FormControl(this.existingCareer?.shortDescription ?? '', {
      nonNullable: true,
      validators: [Validators.required, Validators.maxLength(100)],
    })
  });

  async onSubmit() {
    if (this.careerForm.invalid) return;

    const career: Career = {
      ...(this.existingCareer ?? {}),
      name: this.careerForm.controls.name.value,
      place: this.careerForm.controls.place.value,
      description: this.careerForm.controls.description.value,
      beginDate: new Date(this.careerForm.controls.beginDate.value),
      endDate: this.careerForm.controls.endDate.value ? new Date(this.careerForm.controls.endDate.value) : undefined,
      context: this.careerForm.controls.context.value,
      shortDescription: this.careerForm.controls.shortDescription.value
    };

    try {
      let response: Career;
      if (this.existingCareer?.id) {
        await this.careerService.updateAsync(this.existingCareer.id, career);
        response = career;
      } else {
        response = await this.careerService.addAsync(career);
      }
      this.notificationService.success(this.isEditing ? 'Expérience modifiée.' : 'Expérience créée.');
      this.dialogRef.close(response);
    } catch {
      this.notificationService.error(this.isEditing
        ? "Impossible de modifier l'expérience."
        : "Impossible de créer l'expérience.");
    }
  }

  closeDialog() {
    this.dialogRef.close();
  }

  private toDateInputValue(date: Date | string): string {
    return new Date(date).toISOString().split('T')[0];
  }
}