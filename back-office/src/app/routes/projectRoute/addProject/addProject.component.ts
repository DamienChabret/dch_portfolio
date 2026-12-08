import { Component, inject } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { DIALOG_DATA, DialogRef } from '@angular/cdk/dialog';
import { Project } from 'app/shared/models/Project';
import { ProjectType } from 'app/shared/models/ProjectType';
import { ProjectStatus } from 'app/shared/models/ProjectStatus';
import { ProjectService } from 'app/core/services/ProjectService';
import { NotificationService } from '@utils/NotificationManager';

@Component({
  selector: 'app-add-project',
  templateUrl: './addProject.component.html',
  standalone: true,
  imports: [ReactiveFormsModule],
})
export class AddProjectComponent {
  private dialogRef = inject(DialogRef<Project | undefined>);
  private readonly existingProject = inject(DIALOG_DATA, { optional: true }) as Project | null;
  private projectService = inject(ProjectService);
  private notificationService = inject(NotificationService);

  public listProjectTypes = Object.values(ProjectType);
  public listProjectStatus = Object.values(ProjectStatus);
  public isEditing = !!this.existingProject;

  public projectForm = new FormGroup({
    name: new FormControl(this.existingProject?.name ?? '', { nonNullable: true, validators: [Validators.required, Validators.maxLength(50)] }),
    shortDescription: new FormControl(this.existingProject?.shortDescription ?? '', { nonNullable: true, validators: [Validators.maxLength(100)] }),
    description: new FormControl(this.existingProject?.description ?? '', { nonNullable: true, validators: [Validators.required, Validators.maxLength(1000)] }),
    type: new FormControl(this.existingProject?.type ?? ProjectType.DATA, { nonNullable: true, validators: [Validators.required] }),
    githubLink: new FormControl(this.existingProject?.githubLink ?? '', { validators: [Validators.maxLength(250)] }),
    status: new FormControl<ProjectStatus>(this.existingProject?.status ?? ProjectStatus.TODO),
    images: new FormControl(this.existingProject?.images?.join(', ') ?? ''),
  });

  async onSubmit() {
    if (this.projectForm.invalid) return;

    const project: Project = {
      ...(this.existingProject ?? {}),
      name: this.projectForm.controls.name.value,
      shortDescription: this.projectForm.controls.shortDescription.value,
      description: this.projectForm.controls.description.value,
      type: this.projectForm.controls.type.value,
      githubLink: this.projectForm.controls.githubLink.value || undefined,
      status: this.projectForm.controls.status.value || undefined,
      images: this.parseImages(this.projectForm.controls.images.value || undefined),
    };

    try {
      let response: Project;
      if (this.existingProject?.id) {
        await this.projectService.updateAsync(this.existingProject.id, project);
        response = project;
      } else {
        response = await this.projectService.addAsync(project);
      }
      this.notificationService.success(this.isEditing ? 'Projet modifié.' : 'Projet créé.');
      this.dialogRef.close(response);
    } catch {
      this.notificationService.error(this.isEditing
        ? 'Impossible de modifier le projet.'
        : 'Impossible de créer le projet.');
    }
  }

  closeDialog() {
    this.dialogRef.close();
  }

  private parseImages(raw?: string): string[] {
    if (!raw) return [];
    return raw.split(',').map((url) => url.trim()).filter(Boolean);
  }
}