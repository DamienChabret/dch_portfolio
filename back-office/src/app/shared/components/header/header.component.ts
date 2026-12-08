import { Component, inject } from '@angular/core';
import { RoutesConfig } from 'app/configs/routes.config';
import { RouterModule } from '@angular/router';
import { KeycloakAuthService } from '@services/keycloak-auth.service';

@Component({
  standalone: true,
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.css'],
  imports: [RouterModule]
})
export class HeaderComponent {
  readonly routesConfig = RoutesConfig;
  private readonly auth = inject(KeycloakAuthService);

  public logout(): Promise<void> {
    return this.auth.logout();
  }
}
