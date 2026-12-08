import { Component, inject, OnInit, signal } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ResumeContent, ResumeStyle } from '@models/ResumeContent';
import { GithubService } from '@services/GithubService';
import { ResumeService } from '@services/ResumeServicce';
import { CareerService } from '@services/CareerService';
import { DegreeService } from '@services/DegreeService';
import { ProjectService } from '@services/ProjectService';
import { SkillService } from '@services/SkillService';
import { Career } from '@models/Career';
import { Degree } from '@models/Degree';
import { Project } from '@models/Project';
import { Skill } from '@models/Skill';
import { NotificationService } from '@utils/NotificationManager';

type ResumeCategory = 'projects' | 'careers' | 'degrees' | 'skills';

@Component({
  selector: 'app-settings-route',
  templateUrl: './settings-route.component.html',
  standalone: true,
  imports: [ReactiveFormsModule],
})
export class SettingsRouteComponent implements OnInit {
  private readonly githubService = inject(GithubService);
  private readonly notificationService = inject(NotificationService);
  private readonly resumeService = inject(ResumeService);
  private readonly careerService = inject(CareerService);
  private readonly degreeService = inject(DegreeService);
  private readonly projectService = inject(ProjectService);
  private readonly skillService = inject(SkillService);

  public isSyncing = signal(false);
  public isGenerating = signal(false);
  public isLoadingResumeData = signal(false);
  public loadError = signal(false);
  public careers: Career[] = [];
  public degrees: Degree[] = [];
  public projects: Project[] = [];
  public skills: Skill[] = [];
  public selectedItems: Record<ResumeCategory, string[]> = {
    projects: [],
    careers: [],
    degrees: [],
    skills: [],
  };
  public resumeForm = new FormGroup({
    name: new FormControl('', { nonNullable: true, validators: [Validators.required, Validators.maxLength(100)] }),
    description: new FormControl('', { nonNullable: true, validators: [Validators.maxLength(2000)] }),
    email: new FormControl('', { nonNullable: true, validators: [Validators.email, Validators.maxLength(254)] }),
    phoneNumber: new FormControl('', { nonNullable: true, validators: [Validators.maxLength(30)] }),
    zipCode: new FormControl('', { nonNullable: true, validators: [Validators.maxLength(20)] }),
    city: new FormControl('', { nonNullable: true, validators: [Validators.maxLength(50)] }),
    website: new FormControl('', { nonNullable: true, validators: [Validators.maxLength(250)] }),
    websiteLabel: new FormControl('', { nonNullable: true, validators: [Validators.maxLength(100)] }),
    linkedin: new FormControl('', { nonNullable: true, validators: [Validators.maxLength(100)] }),
    github: new FormControl('', { nonNullable: true, validators: [Validators.maxLength(100)] }),
  });

  public ngOnInit(): void {
    void this.loadResumeData();
  }

  public async synchronizeWithGithub(): Promise<void> {
    this.isSyncing.set(true);
    try {
      const imported = await this.githubService.getProjects();
      this.notificationService.success(`${imported.length} nouveau(x) projet(s) importé(s) depuis GitHub.`);
    } catch {
      this.notificationService.error('La synchronisation GitHub a échoué.');
    } finally {
      this.isSyncing.set(false);
    }
  }

  public isSelected(category: ResumeCategory, id: string | undefined): boolean {
    return !!id && this.selectedItems[category].includes(id);
  }

  public toggleSelection(category: ResumeCategory, id: string | undefined, event: Event): void {
    if (!id) return;

    const checked = (event.target as HTMLInputElement).checked;
    const current = this.selectedItems[category];
    this.selectedItems[category] = checked
      ? [...new Set([...current, id])]
      : current.filter((selectedId) => selectedId !== id);
  }

  public async generateResume(style: ResumeStyle): Promise<void> {
    if (this.resumeForm.invalid || this.isGenerating()) {
      this.resumeForm.markAllAsTouched();
      return;
    }

    this.isGenerating.set(true);
    try {
      const values = this.resumeForm.getRawValue();
      const content: ResumeContent = {
        name: values.name.trim(),
        description: values.description,
        style,
        coordonate: {
          email: values.email,
          phoneNumber: values.phoneNumber,
          zipCode: values.zipCode,
          city: values.city,
          website: values.website,
          websiteLabel: values.websiteLabel,
          linkedin: values.linkedin,
          github: values.github,
        },
        projects: this.projects.filter((project) => this.isSelected('projects', project.id)),
        careers: this.careers.filter((career) => this.isSelected('careers', career.id)),
        degrees: this.degrees.filter((degree) => this.isSelected('degrees', degree.id)),
        skills: this.skills.filter((skill) => this.isSelected('skills', skill.id)),
      };

      const pdf = await this.resumeService.generateResume(content);
      const url = URL.createObjectURL(pdf);
      const link = document.createElement('a');
      link.href = url;
      link.download = `cv-${style.toLowerCase()}.pdf`;
      link.click();
      window.setTimeout(() => URL.revokeObjectURL(url), 1000);
      this.notificationService.success('CV généré et téléchargé.');
    } catch {
      this.notificationService.error('La génération du CV a échoué.');
    } finally {
      this.isGenerating.set(false);
    }
  }

  private async loadResumeData(): Promise<void> {
    this.isLoadingResumeData.set(true);
    try {
      [this.projects, this.careers, this.degrees, this.skills] = await Promise.all([
        this.projectService.getAllAsync(),
        this.careerService.getAllAsync(),
        this.degreeService.getAllAsync(),
        this.skillService.getAllAsync(),
      ]);
      this.selectedItems = {
        projects: this.projects.flatMap((item) => item.id ? [item.id] : []),
        careers: this.careers.flatMap((item) => item.id ? [item.id] : []),
        degrees: this.degrees.flatMap((item) => item.id ? [item.id] : []),
        skills: this.skills.flatMap((item) => item.id ? [item.id] : []),
      };
    } catch {
      this.loadError.set(true);
      this.notificationService.error('Impossible de charger les données pour le CV.');
    } finally {
      this.isLoadingResumeData.set(false);
    }
  }
}
