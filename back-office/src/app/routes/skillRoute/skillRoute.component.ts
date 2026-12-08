import { Component, inject, OnInit } from '@angular/core';
import { Dialog } from '@angular/cdk/dialog';
import { Skill } from 'app/shared/models/Skill';
import { SkillService } from 'app/core/services/SkillService';
import { AddButtonComponent } from '@components/buttons/AddButton/AddButton.component';
import { AddSkillComponent } from './addSkill/addSkill.component';
import { NotificationService } from '@utils/NotificationManager';

@Component({
  selector: 'app-skill-route',
  templateUrl: './skillRoute.component.html',
  standalone: true,
  imports: [AddButtonComponent],
})
export class SkillRouteComponent implements OnInit {
  private skillService: SkillService = inject(SkillService);
  private dialog: Dialog = inject(Dialog);
  private notificationService = inject(NotificationService);

  public skills: Skill[] = [];

  ngOnInit() {
    this.getAllSkills();
  }

  private async getAllSkills() {
    try {
      this.skills = await this.skillService.getAllAsync();
    } catch {
      this.notificationService.error('Impossible de charger les compétences.');
    }
  }

  public openAddSkillDialog(): void {
    this.openSkillDialog();
  }

  public openEditSkillDialog(skill: Skill): void {
    this.openSkillDialog(skill);
  }

  private openSkillDialog(skill?: Skill): void {
    const dialogRef = this.dialog.open<Skill | undefined>(AddSkillComponent, {
      backdropClass: 'bg-slate-950/70',
      panelClass: 'add-skill-panel',
      data: skill,
    });

    dialogRef.closed.subscribe((result) => {
      if (result) {
        this.skills = this.skills.some((item) => item.id === result.id)
          ? this.skills.map((item) => item.id === result.id ? result : item)
          : [...this.skills, result];
      }
    });
  }

  public async deleteSkill(skillId: string) {
    try {
      await this.skillService.deleteAsync(skillId);
      this.skills = this.skills.filter((skill) => skill.id !== skillId);
      this.notificationService.success('Compétence supprimée.');
    } catch {
      this.notificationService.error('Impossible de supprimer la compétence.');
    }
  }
}