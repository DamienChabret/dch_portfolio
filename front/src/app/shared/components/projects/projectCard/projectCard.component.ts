import { Component, OnInit, Input, Output, EventEmitter } from '@angular/core';
import { ProjectType } from 'app/shared/models/ProjectType';
import { CommonModule } from '@angular/common';
import { Project } from 'app/shared/models/Project';
@Component({
  selector: 'app-projectCard',
  templateUrl: './projectCard.component.html',
  styleUrls: ['./projectCard.component.css'],
  imports: [CommonModule],
  standalone: true
})
export class ProjectCardComponent implements OnInit {
  @Input()
  public Project!: Project;

  @Output()
  public projectEvent: EventEmitter<string> = new EventEmitter<string>();

  constructor() { }

  ngOnInit() {
  }

  sendClickEvent() {
    this.projectEvent.emit(this.Project.id);
  }

}
