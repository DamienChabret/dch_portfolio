import { Component, inject, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Project } from 'app/shared/models/Project';
import { CommonModule } from '@angular/common';
import { PrimaryCarouselComponent } from '@components/primaryCarousel/primaryCarousel.component';
import {ProjectService} from "app/core/services/ProjectService";

@Component({
  selector: 'app-project',
  templateUrl: './project.component.html',
  styleUrls: ['./project.component.css'],
  imports: [CommonModule, PrimaryCarouselComponent],
  standalone: true
})
export class ProjectComponent implements OnInit {
  private projectService : ProjectService = inject(ProjectService);
  private route : ActivatedRoute = inject(ActivatedRoute);
  project! : Project | undefined;
  loadError = false;

  async ngOnInit() {
    const ProjectId = this.route.snapshot.paramMap.get('id');
    if (ProjectId) {
      try {
        this.project = await this.projectService.getById(ProjectId);
      } catch {
        this.loadError = true;
      }
    }
  }
}
