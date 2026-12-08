import { Component, inject } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { DIALOG_DATA, DialogRef } from '@angular/cdk/dialog';
import { Degree } from 'app/shared/models/Degree';
import { DegreeService } from 'app/core/services/DegreeService';
import { NotificationService } from '@utils/NotificationManager';

@Component({
  selector: 'app-add-degree',
  templateUrl: './addDegree.component.html',
  standalone: true,
  imports: [ReactiveFormsModule],
})
export class AddDegreeComponent {
  private dialogRef = inject(DialogRef<Degree | undefined>);
  private readonly existingDegree = inject(DIALOG_DATA, { optional: true }) as Degree | null;
  private degreeService = inject(DegreeService);
  private notificationService = inject(NotificationService);
  public isEditing = !!this.existingDegree;

  public degreeForm = new FormGroup({
    name: new FormControl(this.existingDegree?.name ?? '', { nonNullable: true, validators: [Validators.required, Validators.maxLength(100)] }),
    description: new FormControl(this.existingDegree?.description ?? '', { nonNullable: true, validators: [Validators.required, Validators.maxLength(1000)] }),
    dateObtained: new FormControl(this.toDateInputValue(this.existingDegree?.dateObtained ?? new Date()), {
      nonNullable: true,
      validators: [Validators.required],
    }),
  });

  async onSubmit() {
    if (this.degreeForm.invalid) return;

    const degree: Degree = {
      ...(this.existingDegree ?? {}),
      name: this.degreeForm.controls.name.value,
      description: this.degreeForm.controls.description.value,
      dateObtained: new Date(this.degreeForm.controls.dateObtained.value),
    };

    try {
      let response: Degree;
      if (this.existingDegree?.id) {
        await this.degreeService.updateAsync(this.existingDegree.id, degree);
        response = degree;
      } else {
        response = await this.degreeService.addAsync(degree);
      }
      this.notificationService.success(this.isEditing ? 'Diplôme modifié.' : 'Diplôme créé.');
      this.dialogRef.close(response);
    } catch {
      this.notificationService.error(this.isEditing
        ? 'Impossible de modifier le diplôme.'
        : 'Impossible de créer le diplôme.');
    }
  }

  closeDialog() {
    this.dialogRef.close();
  }

  private toDateInputValue(date: Date | string): string {
    return new Date(date).toISOString().split('T')[0];
  }
}