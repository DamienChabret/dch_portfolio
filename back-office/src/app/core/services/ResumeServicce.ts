import { Injectable } from "@angular/core";
import { environment } from "@environments/environment";
import { ResumeContent } from "@models/ResumeContent";
import { EndpointConfig } from "app/configs/endpoints.config";
import { KeycloakAuthService } from "./keycloak-auth.service";

/**
 * Github service qui permet de synchroniser les projets github sur la base de donnée de l'application
 */
@Injectable({providedIn: 'root'})
export class ResumeService {
   constructor(private readonly auth: KeycloakAuthService) {}

   public async generateResume(resumeContent: ResumeContent): Promise<Blob> {
      const headers: Headers = new Headers();
      headers.set('Content-Type', 'application/json');
      headers.set('Accept', 'application/pdf');
      const request: RequestInfo = new Request(environment.apiUrl + EndpointConfig.RESUME_GENERATION, {
         method: 'POST',
         headers: headers,
         body: JSON.stringify(resumeContent)
      });
      const response = await this.auth.fetch(request);
      if (!response.ok) {
         throw new Error(`Resume generation failed (${response.status}).`);
      }

      if (!response.headers.get('Content-Type')?.includes('application/pdf')) {
         throw new Error('Resume API did not return a PDF.');
      }

      return response.blob();
   }
}