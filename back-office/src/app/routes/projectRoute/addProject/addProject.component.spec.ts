import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { DIALOG_DATA, DialogRef } from '@angular/cdk/dialog';
import { ProjectService } from 'app/core/services/ProjectService';
import { NotificationService } from '@utils/NotificationManager';
import { ProjectType } from 'app/shared/models/ProjectType';

import { AddProjectComponent } from './addProject.component';

describe('AddProjectComponent', () => {
  let component: AddProjectComponent;
  let fixture: ComponentFixture<AddProjectComponent>;
  let projectService: jasmine.SpyObj<ProjectService>;

  beforeEach(async(() => {
    projectService = jasmine.createSpyObj<ProjectService>('ProjectService', ['addAsync', 'updateAsync']);
    projectService.addAsync.and.resolveTo({
      name: 'Portfolio',
      shortDescription: 'Résumé',
      description: 'Description',
      type: ProjectType.DATA,
    });

    TestBed.configureTestingModule({
      imports: [AddProjectComponent],
      providers: [
        { provide: ProjectService, useValue: projectService },
        { provide: DialogRef, useValue: { close: jasmine.createSpy('close') } },
        {
          provide: NotificationService,
          useValue: {
            success: jasmine.createSpy('success'),
            error: jasmine.createSpy('error'),
          },
        },
      ],
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(AddProjectComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should include parsed image URLs in the created project', async () => {
    component.projectForm.patchValue({
      name: 'Portfolio',
      shortDescription: 'Résumé',
      description: 'Description',
      images: ' https://example.com/one.png, https://example.com/two.png ',
    });

    await component.onSubmit();

    expect(projectService.addAsync).toHaveBeenCalledWith(
      jasmine.objectContaining({
        images: ['https://example.com/one.png', 'https://example.com/two.png'],
      }),
    );
  });

  it('should send an empty list when project images are cleared', async () => {
    component.projectForm.patchValue({
      name: 'Portfolio',
      description: 'Description',
      images: '',
    });

    await component.onSubmit();

    expect(projectService.addAsync).toHaveBeenCalledWith(
      jasmine.objectContaining({ images: [] }),
    );
  });

  it('should submit an update for an existing project', async () => {
    const updatedProject = {
      id: 'existing-id',
      name: 'Portfolio',
      shortDescription: 'Résumé',
      description: 'Description',
      type: ProjectType.DATA,
    };
    fixture.destroy();
    TestBed.resetTestingModule();
    projectService = jasmine.createSpyObj<ProjectService>('ProjectService', ['addAsync', 'updateAsync']);
    projectService.updateAsync.and.resolveTo();
    await TestBed.configureTestingModule({
      imports: [AddProjectComponent],
      providers: [
        { provide: ProjectService, useValue: projectService },
        { provide: DialogRef, useValue: { close: jasmine.createSpy('close') } },
        { provide: DIALOG_DATA, useValue: updatedProject },
        {
          provide: NotificationService,
          useValue: {
            success: jasmine.createSpy('success'),
            error: jasmine.createSpy('error'),
          },
        },
      ],
    }).compileComponents();
    fixture = TestBed.createComponent(AddProjectComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
    component.projectForm.patchValue({ name: 'Portfolio modifié', images: '' });

    await component.onSubmit();

    expect(projectService.updateAsync).toHaveBeenCalledWith(
      'existing-id',
      jasmine.objectContaining({ name: 'Portfolio modifié', images: [] }),
    );
  });
});
