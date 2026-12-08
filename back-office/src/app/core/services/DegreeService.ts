import { Injectable } from "@angular/core";
import { environment } from "@environments/environment";
import { Degree } from "app/shared/models/Degree"
import { EndpointConfig } from "app/configs/endpoints.config";
import { KeycloakAuthService } from "./keycloak-auth.service";

@Injectable({ providedIn: 'root' })
export class DegreeService {
   constructor(private readonly auth: KeycloakAuthService) {}

   public async getByIdAsync(id : string): Promise<Degree> {
      return this.auth.fetchJson<Degree>(environment.apiUrl + EndpointConfig.DEGREE_ID(id));
   }

   public async getAllAsync(): Promise<Degree[]> {
      return this.auth.fetchJson<Degree[]>(environment.apiUrl + EndpointConfig.DEGREE);
   }

   public async addAsync(degree : Degree) : Promise<Degree> {
      const headers: Headers = new Headers();
      headers.set('Content-Type', 'application/json');
      headers.set('Accept', 'application/json');
      const request: RequestInfo = new Request(environment.apiUrl + EndpointConfig.DEGREE, {
         method: 'POST',
         headers: headers,
         body: JSON.stringify(degree)
      });
      return this.auth.fetchJson<Degree>(request);
   }

   public async updateAsync(id: string, degree: Degree): Promise<void> {
      const request = new Request(environment.apiUrl + EndpointConfig.DEGREE_ID(id), {
         method: 'PUT',
         headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
         body: JSON.stringify(degree),
      });
      await this.auth.fetchNoContent(request);
   }

   public async deleteAsync(id: string): Promise<void> {
      const headers: Headers = new Headers();
      const request: RequestInfo = new Request(environment.apiUrl + EndpointConfig.DEGREE_ID(id), {
               method: 'DELETE',
               headers: headers
            });
      
      await this.auth.fetchNoContent(request);
   }
}