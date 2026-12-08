import { Component, inject, OnInit } from '@angular/core';
import { Dialog } from '@angular/cdk/dialog';
import { Project } from 'app/shared/models/Project';
import { ProjectService } from 'app/core/services/ProjectService';
import { AddButtonComponent } from "@components/buttons/AddButton/AddButton.component";
import { AddProjectComponent } from './addProject/addProject.component';
import { NotificationService } from '@utils/NotificationManager';

@Component({
  selector: 'app-project-route',
  templateUrl: './projectRoute.component.html',
  standalone: true,
  imports: [AddButtonComponent],
})
export class ProjectRouteComponent implements OnInit {
  private projectService: ProjectService = inject(ProjectService);
  private dialog: Dialog = inject(Dialog);
  private notificationService = inject(NotificationService);

  public projects: Project[] = [];

  public columns: { key: keyof Project; label: string }[] = [
    { key: 'name', label: 'Nom' },
    { key: 'shortDescription', label: 'Résumé' },
    { key: 'description', label: 'Description' },
    { key: 'type', label: 'Type' },
    { key: 'githubLink', label: 'Github' },
    { key: 'status', label: 'Statut' },
  ];


  ngOnInit() {
    this.getAllProjects();
  }

  private async getAllProjects() {
    try {
      this.projects = await this.projectService.getAllAsync();
    } catch {
      this.notificationService.error('Impossible de charger les projets.');
    }
  }

  public openAddProjectDialog(): void {
    this.openProjectDialog();
  }

  public openEditProjectDialog(project: Project): void {
    this.openProjectDialog(project);
  }

  private openProjectDialog(project?: Project): void {
    const dialogRef = this.dialog.open<Project | undefined>(AddProjectComponent, {
      backdropClass: 'bg-slate-950/70',
      panelClass: 'add-project-panel',
      data: project,
    });

    dialogRef.closed.subscribe((result) => {
      if (result) {
        this.projects = this.projects.some((item) => item.id === result.id)
          ? this.projects.map((item) => item.id === result.id ? result : item)
          : [...this.projects, result];
      }
    });
  }

  public async deleteProject(projectId: string) {
    try {
     await this.projectService.deleteAsync(projectId.toString());
     this.projects = this.projects.filter((project) => project.id !== projectId);
     this.notificationService.success('Projet supprimé.');
    } catch {
     this.notificationService.error('Impossible de supprimer le projet.');
    }
  }
}