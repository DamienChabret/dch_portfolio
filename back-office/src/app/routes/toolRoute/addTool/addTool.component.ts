import { Component, inject } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { DIALOG_DATA, DialogRef } from '@angular/cdk/dialog';
import { Tool } from 'app/shared/models/Tool';
import { ToolService } from 'app/core/services/ToolService';
import { NotificationService } from '@utils/NotificationManager';

@Component({
  selector: 'app-add-tool',
  templateUrl: './addTool.component.html',
  standalone: true,
  imports: [ReactiveFormsModule],
})
export class AddToolComponent {
  private dialogRef = inject(DialogRef<Tool | undefined>);
  private readonly existingTool = inject(DIALOG_DATA, { optional: true }) as Tool | null;
  private toolService = inject(ToolService);
  private notificationService = inject(NotificationService);
  public isEditing = !!this.existingTool;

  public toolForm = new FormGroup({
    name: new FormControl(this.existingTool?.name ?? '', { nonNullable: true, validators: [Validators.required, Validators.maxLength(100)] }),
    description: new FormControl(this.existingTool?.description ?? '', { nonNullable: true, validators: [Validators.maxLength(500)] }),
  });

  async onSubmit() {
    if (this.toolForm.invalid) return;

    const tool: Tool = {
      ...(this.existingTool ?? {}),
      name: this.toolForm.controls.name.value,
      description: this.toolForm.controls.description.value,
    };

    try {
      let response: Tool;
      if (this.existingTool?.id) {
        await this.toolService.updateAsync(this.existingTool.id, tool);
        response = tool;
      } else {
        response = await this.toolService.addAsync(tool);
      }
      this.notificationService.success(this.isEditing ? 'Outil modifié.' : 'Outil créé.');
      this.dialogRef.close(response);
    } catch {
      this.notificationService.error(this.isEditing
        ? "Impossible de modifier l'outil."
        : "Impossible de créer l'outil.");
    }
  }

  closeDialog() {
    this.dialogRef.close();
  }
}