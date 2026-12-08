import { Injectable } from "@angular/core";
import { Career } from "app/shared/models/Career";
import { EndpointConfig } from "app/configs/endpoints.config";
import { environment } from "@environments/environment";
import { KeycloakAuthService } from "./keycloak-auth.service";

@Injectable({providedIn: 'root'})
export class CareerService {
   constructor(private readonly auth: KeycloakAuthService) {}

   public async getAllAsync() : Promise<Career[]> {
      return this.auth.fetchJson<Career[]>(environment.apiUrl + EndpointConfig.CAREERS);
   }
   
   public async getByIdAsync(id: string) : Promise<Career> {
      return this.auth.fetchJson<Career>(environment.apiUrl + EndpointConfig.CAREERS_ID(id));
   }

   public async addAsync(career: Career): Promise<Career> {
      const headers: Headers = new Headers();
      headers.set('Content-Type', 'application/json');
      headers.set('Accept', 'application/json');
      const request: RequestInfo = new Request(environment.apiUrl + EndpointConfig.CAREERS, {
         method: 'POST',
         headers: headers,
         body: JSON.stringify(career)
      });

      return this.auth.fetchJson<Career>(request);
   }

   public async updateAsync(id: string, career: Career): Promise<void> {
      const request = new Request(environment.apiUrl + EndpointConfig.CAREERS_ID(id), {
         method: 'PUT',
         headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
         body: JSON.stringify(career),
      });
      await this.auth.fetchNoContent(request);
   }

   public async deleteAsync(id: string): Promise<void> {
      const headers: Headers = new Headers();
      const request: RequestInfo = new Request(environment.apiUrl + EndpointConfig.CAREERS_ID(id), {
               method: 'DELETE',
               headers: headers
            });
      
      await this.auth.fetchNoContent(request);
   }
}