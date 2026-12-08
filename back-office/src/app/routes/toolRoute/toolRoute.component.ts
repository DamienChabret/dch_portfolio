import { Component, inject, OnInit } from '@angular/core';
import { Dialog } from '@angular/cdk/dialog';
import { Tool } from 'app/shared/models/Tool';
import { ToolService } from 'app/core/services/ToolService';
import { AddButtonComponent } from "@components/buttons/AddButton/AddButton.component";
import { AddToolComponent } from './addTool/addTool.component';
import { NotificationService } from '@utils/NotificationManager';

@Component({
  selector: 'app-tool-route',
  templateUrl: './toolRoute.component.html',
  standalone: true,
  imports: [AddButtonComponent],
})
export class ToolRouteComponent implements OnInit {
  private toolService: ToolService = inject(ToolService);
  private dialog: Dialog = inject(Dialog);
  private notificationService = inject(NotificationService);

  public tools: Tool[] = [];

  public columns: { key: keyof Tool; label: string }[] = [
    { key: 'name', label: 'Nom' },
    { key: 'description', label: 'Description' },
  ];

  ngOnInit() {
    this.getAllTools();
  }

  private async getAllTools() {
    try {
      this.tools = await this.toolService.getAllAsync();
    } catch {
      this.notificationService.error('Impossible de charger les outils.');
    }
  }

  public openAddToolDialog(): void {
    this.openToolDialog();
  }

  public openEditToolDialog(tool: Tool): void {
    this.openToolDialog(tool);
  }

  private openToolDialog(tool?: Tool): void {
    const dialogRef = this.dialog.open<Tool | undefined>(AddToolComponent, {
      backdropClass: 'bg-slate-950/70',
      panelClass: 'add-tool-panel',
      data: tool,
    });

    dialogRef.closed.subscribe((result) => {
      if (result) {
        this.tools = this.tools.some((item) => item.id === result.id)
          ? this.tools.map((item) => item.id === result.id ? result : item)
          : [...this.tools, result];
      }
    });
  }

  public async deleteTool(toolId: string) {
    try {
      await this.toolService.deleteAsync(toolId);
      this.tools = this.tools.filter((tool) => tool.id !== toolId);
      this.notificationService.success('Outil supprimé.');
    } catch {
      this.notificationService.error("Impossible de supprimer l'outil.");
    }
  }
}