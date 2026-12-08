import { CommonModule } from '@angular/common';
import {Component, inject, OnInit} from '@angular/core';
import { Career } from 'app/shared/models/Career';
import { TimelineComponent } from '@components/timeline/timeline.component';
import { CareerService } from 'app/core/services/CareerService';
@Component({
  selector: 'app-career',
  templateUrl: './career.component.html',
  styleUrls: ['./career.component.css'],
  standalone: true,
  imports: [ CommonModule, TimelineComponent ]
})
export class CareerComponent implements OnInit {
  private projectService : CareerService = inject(CareerService);
  listOfCareers : Career[] = [];
  loadError = false;

  constructor() { }

  async ngOnInit() {
    this.sortCareerDesc();
  }

  private async sortCareerDesc() {
    try {
      this.listOfCareers = (await this.projectService.getAll()).sort((a: Career, b : Career) => {
        return new Date(b.beginDate).getTime() - new Date(a.beginDate).getTime();
      });
    } catch {
      this.loadError = true;
    }
  }
}
