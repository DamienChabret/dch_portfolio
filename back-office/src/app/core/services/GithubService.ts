import { Injectable } from "@angular/core";
import { environment } from "@environments/environment";
import { EndpointConfig } from "app/configs/endpoints.config";
import { Project } from "app/shared/models/Project";
import { KeycloakAuthService } from "./keycloak-auth.service";

/**
 * Github service qui permet de synchroniser les projets github sur la base de donnée de l'application
 */
@Injectable({providedIn: 'root'})
export class GithubService {
   constructor(private readonly auth: KeycloakAuthService) {}

   public async getProjects(): Promise<Project[]> {
      return this.auth.fetchJson<Project[]>(environment.apiUrl + EndpointConfig.GITHUB_SYNCHRONIZATION, { method: 'POST' });
   }
}