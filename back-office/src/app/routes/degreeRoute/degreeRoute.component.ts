import { Component, inject, OnInit } from '@angular/core';
import { Dialog } from '@angular/cdk/dialog';
import { Degree } from 'app/shared/models/Degree';
import { DegreeService } from 'app/core/services/DegreeService';
import { AddButtonComponent } from "@components/buttons/AddButton/AddButton.component";
import { AddDegreeComponent } from './addDegree/addDegree.component';
import { NotificationService } from '@utils/NotificationManager';

@Component({
  selector: 'app-degree-route',
  templateUrl: './degreeRoute.component.html',
  standalone: true,
  imports: [AddButtonComponent],
})
export class DegreeRouteComponent implements OnInit {
  private degreeService: DegreeService = inject(DegreeService);
  private dialog: Dialog = inject(Dialog);
  private notificationService = inject(NotificationService);

  public degrees: Degree[] = [];

  public columns: { key: keyof Degree; label: string }[] = [
    { key: 'name', label: 'Nom' },
    { key: 'description', label: 'Description' },
    { key: 'dateObtained', label: "Date d'obtention" },
  ];

  ngOnInit() {
    this.getAllDegrees();
  }

  private async getAllDegrees() {
    try {
      this.degrees = await this.degreeService.getAllAsync();
    } catch {
      this.notificationService.error('Impossible de charger les diplômes.');
    }
  }

  public openAddDegreeDialog(): void {
    this.openDegreeDialog();
  }

  public openEditDegreeDialog(degree: Degree): void {
    this.openDegreeDialog(degree);
  }

  private openDegreeDialog(degree?: Degree): void {
    const dialogRef = this.dialog.open<Degree | undefined>(AddDegreeComponent, {
      backdropClass: 'bg-slate-950/70',
      panelClass: 'add-degree-panel',
      data: degree,
    });

    dialogRef.closed.subscribe((result) => {
      if (result) {
        this.degrees = this.degrees.some((item) => item.id === result.id)
          ? this.degrees.map((item) => item.id === result.id ? result : item)
          : [...this.degrees, result];
      }
    });
  }

  public async deleteDegree(degreeId: string) {
    try {
      await this.degreeService.deleteAsync(degreeId);
      this.degrees = this.degrees.filter((degree) => degree.id !== degreeId);
      this.notificationService.success('Diplôme supprimé.');
    } catch {
      this.notificationService.error('Impossible de supprimer le diplôme.');
    }
  }
}