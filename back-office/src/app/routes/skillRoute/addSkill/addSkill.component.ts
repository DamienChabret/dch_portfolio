import { Component, inject } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { DIALOG_DATA, DialogRef } from '@angular/cdk/dialog';
import { Skill } from 'app/shared/models/Skill';
import { SkillService } from 'app/core/services/SkillService';
import { NotificationService } from '@utils/NotificationManager';

@Component({
  selector: 'app-add-skill',
  templateUrl: './addSkill.component.html',
  standalone: true,
  imports: [ReactiveFormsModule],
})
export class AddSkillComponent {
  private dialogRef = inject(DialogRef<Skill | undefined>);
  private readonly existingSkill = inject(DIALOG_DATA, { optional: true }) as Skill | null;
  private skillService = inject(SkillService);
  private notificationService = inject(NotificationService);
  public isEditing = !!this.existingSkill;

  public skillForm = new FormGroup({
    name: new FormControl(this.existingSkill?.name ?? '', { nonNullable: true, validators: [Validators.required, Validators.maxLength(50)] }),
  });

  async onSubmit() {
    if (this.skillForm.invalid) return;

    const skill: Skill = {
      ...(this.existingSkill ?? {}),
      name: this.skillForm.controls.name.value,
    };

    try {
      let response: Skill;
      if (this.existingSkill?.id) {
        await this.skillService.updateAsync(this.existingSkill.id, skill);
        response = skill;
      } else {
        response = await this.skillService.addAsync(skill);
      }
      this.notificationService.success(this.isEditing ? 'Compétence modifiée.' : 'Compétence créée.');
      this.dialogRef.close(response);
    } catch {
      this.notificationService.error(this.isEditing
        ? 'Impossible de modifier la compétence.'
        : 'Impossible de créer la compétence.');
    }
  }

  closeDialog() {
    this.dialogRef.close();
  }
}