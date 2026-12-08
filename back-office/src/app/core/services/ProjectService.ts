import { Injectable } from "@angular/core";
import { EndpointConfig } from "app/configs/endpoints.config";
import { environment } from "@environments/environment";
import {Project} from "app/shared/models/Project";
import { KeycloakAuthService } from "./keycloak-auth.service";

@Injectable({providedIn: 'root'})
export class ProjectService {
    constructor(private readonly auth: KeycloakAuthService) {}

    public async getAllAsync() : Promise<Project[]> {
        return this.auth.fetchJson<Project[]>(environment.apiUrl + EndpointConfig.PROJECTS);
    }
    
    public async getByIdAsync(id: string) : Promise<Project> {
        return this.auth.fetchJson<Project>(environment.apiUrl + EndpointConfig.PROJECTS_ID(id));
    }
    
    public async addAsync(project: Project) : Promise<Project> {
        const headers: Headers = new Headers();
        headers.set('Content-Type', 'application/json');
        headers.set('Accept', 'application/json');
        const request: RequestInfo = new Request(environment.apiUrl + EndpointConfig.PROJECTS, {
            method: 'POST',
            headers: headers,
            body: JSON.stringify(project)
        });
        return this.auth.fetchJson<Project>(request);
    }

    public async updateAsync(id: string, project: Project): Promise<void> {
        const request = new Request(environment.apiUrl + EndpointConfig.PROJECTS_ID(id), {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
            body: JSON.stringify(project),
        });
        await this.auth.fetchNoContent(request);
    }

   public async deleteAsync(id: string): Promise<void> {
      const headers: Headers = new Headers();
      const request: RequestInfo = new Request(environment.apiUrl + EndpointConfig.PROJECTS_ID(id), {
               method: 'DELETE',
               headers: headers
            });
      
     await this.auth.fetchNoContent(request);
   }
}