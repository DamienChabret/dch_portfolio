import { CommonModule } from '@angular/common';
import { Component, Inject, Input } from '@angular/core';
import { InAppNotification } from 'app/shared/models/InterfaceNotificationInApp';
import { NotificationService } from '@utils/NotificationManager';

@Component({
  standalone: true,
  selector: 'app-notification',
  template: `
    <div class="notification" [ngClass]="notification.Type">
      <p>{{ notification.Type | uppercase }}</p>
      <span>{{ notification.Message }}</span>
      <button (click)="close()">×</button>
    </div>
  `,
  styles: [
    `
      .notification {
        padding: 1em;
        margin: 0.5em;
        border-radius: 5px;
        color: white;
        position: relative;
      }
      .notification.Success {
        background: #1b8534ff;
      }
      .notification.Error {
        background: #7c1f28ff;
      }
      .notification.Info {
        background: #c6c6c6ff;
      }
      .notification.Warning {
        background: #ac881dff;
        color: black;
      }
      button {
        position: absolute;
        top: 0.2em;
        right: 0.5em;
        background: transparent;
        border: none;
        color: inherit;
        font-size: 1.2em;

        &:hover {
          cursor: pointer;
        }
      }
    `,
  ],
  imports: [CommonModule],
})
export class NotificationComponent {
  @Input() notification!: InAppNotification;
  private notificationService : NotificationService = Inject(NotificationService);

  close() {
    this.notificationService.remove(this.notification.Id);
  }
}
