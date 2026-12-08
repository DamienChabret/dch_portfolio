import { Injectable } from "@angular/core";
import { environment } from "@environments/environment";
import { Tool } from "app/shared/models/Tool";
import { EndpointConfig } from "app/configs/endpoints.config";
import { KeycloakAuthService } from "./keycloak-auth.service";

@Injectable({ providedIn: 'root'})
export class ToolService {
   constructor(private readonly auth: KeycloakAuthService) {}

   public async getAllAsync() : Promise<Tool[]>{
      return this.auth.fetchJson<Tool[]>(environment.apiUrl + EndpointConfig.TOOLS);
   }

   public async addAsync(tool : Tool) : Promise<Tool> {
      const headers: Headers = new Headers();
      headers.set('Content-Type', 'application/json');
      headers.set('Accept', 'application/json');
      const request: RequestInfo = new Request(environment.apiUrl + EndpointConfig.TOOLS, {
               method: 'POST',
               headers: headers,
               body: JSON.stringify(tool)
            });
      
      return this.auth.fetchJson<Tool>(request);
   }

   public async updateAsync(id: string, tool: Tool): Promise<void> {
      const request = new Request(environment.apiUrl + EndpointConfig.TOOL_ID(id), {
         method: 'PUT',
         headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
         body: JSON.stringify(tool),
      });
      await this.auth.fetchNoContent(request);
   }

   public async deleteAsync(id: string): Promise<void> {
     const headers: Headers = new Headers();
      const request: RequestInfo = new Request(environment.apiUrl + EndpointConfig.TOOL_ID(id), {
               method: 'DELETE',
               headers: headers
            });
      
      await this.auth.fetchNoContent(request);
   }
}