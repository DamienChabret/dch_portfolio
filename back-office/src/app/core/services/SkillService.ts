import { Injectable } from "@angular/core";
import { EndpointConfig } from "app/configs/endpoints.config";
import { environment } from "@environments/environment";
import { Skill } from "app/shared/models/Skill";
import { KeycloakAuthService } from "./keycloak-auth.service";

@Injectable({providedIn: 'root'})
export class SkillService {
    constructor(private readonly auth: KeycloakAuthService) {}

    public async getAllAsync() : Promise<Skill[]> {
        return this.auth.fetchJson<Skill[]>(environment.apiUrl + EndpointConfig.SKILLS);
    }
    
    public async getByIdAsync(id: string) : Promise<Skill> {
        return this.auth.fetchJson<Skill>(environment.apiUrl + EndpointConfig.SKILLS_ID(id));
    }

    public async addAsync(skill: Skill) : Promise<Skill> {
      const headers: Headers = new Headers();
      headers.set('Content-Type', 'application/json');
      headers.set('Accept', 'application/json');
      const request: RequestInfo = new Request(environment.apiUrl + EndpointConfig.SKILLS, {
         method: 'POST',
         headers: headers,
         body: JSON.stringify(skill)
      });

      return this.auth.fetchJson<Skill>(request);
    }

    public async updateAsync(id: string, skill: Skill): Promise<void> {
      const request = new Request(environment.apiUrl + EndpointConfig.SKILLS_ID(id), {
         method: 'PUT',
         headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
         body: JSON.stringify(skill),
      });
      await this.auth.fetchNoContent(request);
    }

   public async deleteAsync(id: string): Promise<void> {
      const headers: Headers = new Headers();
      const request: RequestInfo = new Request(environment.apiUrl + EndpointConfig.SKILLS_ID(id), {
               method: 'DELETE',
               headers: headers
            });
      
      await this.auth.fetchNoContent(request);
   }
}