import { Component, inject, OnInit } from '@angular/core';
import { Dialog } from '@angular/cdk/dialog';
import { Career } from 'app/shared/models/Career';
import { CareerService } from 'app/core/services/CareerService';
import { AddButtonComponent } from "@components/buttons/AddButton/AddButton.component";
import { AddCareerComponent } from './addCareer/addCareer.component';
import { NotificationService } from '@utils/NotificationManager';

@Component({
  selector: 'app-career-route',
  templateUrl: './careerRoute.component.html',
  standalone: true,
  imports: [AddButtonComponent],
})
export class CareerRouteComponent implements OnInit {
  private careerService: CareerService = inject(CareerService);
  private dialog: Dialog = inject(Dialog);
  private notificationService = inject(NotificationService);

  public careers: Career[] = [];

  public columns: { key: keyof Career; label: string }[] = [
    { key: 'name', label: 'Nom' },
    { key: 'shortDescription', label: 'Résumé' },
    { key: 'place', label: 'Lieu' },
    { key: 'beginDate', label: 'Début' },
    { key: 'endDate', label: 'Fin' },
    { key: 'context', label: 'Contexte' },
  ];

  ngOnInit() {
    this.getAllCareers();
  }

  private async getAllCareers() {
    try {
      this.careers = await this.careerService.getAllAsync();
    } catch {
      this.notificationService.error('Impossible de charger les expériences.');
    }
  }

  public openAddCareerDialog(): void {
    this.openCareerDialog();
  }

  public openEditCareerDialog(career: Career): void {
    this.openCareerDialog(career);
  }

  private openCareerDialog(career?: Career): void {
    const dialogRef = this.dialog.open<Career | undefined>(AddCareerComponent, {
      backdropClass: 'bg-slate-950/70',
      panelClass: 'add-career-panel',
      data: career,
    });

    dialogRef.closed.subscribe((result) => {
      if (result) {
        this.careers = this.careers.some((item) => item.id === result.id)
          ? this.careers.map((item) => item.id === result.id ? result : item)
          : [...this.careers, result];
      }
    });
  }

  public async deleteCareer(careerId: string) {
    try {
      await this.careerService.deleteAsync(careerId.toString());
      this.careers = this.careers.filter((career) => career.id !== careerId);
      this.notificationService.success('Expérience supprimée.');
    } catch {
      this.notificationService.error("Impossible de supprimer l'expérience.");
    }
  }
}