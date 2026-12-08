import { Injectable } from "@angular/core";
import { Career } from "app/shared/models/Career";
import { EndpointConfig } from "app/configs/endpoints.config";
import { environment } from "@environments/environment";
import { fetchJson } from "./api-response";

@Injectable({providedIn: 'root'})
export class CareerService {
   public getAll() : Promise<Career[]> {
      return fetchJson<Career[]>(environment.apiUrl + EndpointConfig.CAREERS);
   }
   
   public getById(id: string) : Promise<Career> {
      return fetchJson<Career>(environment.apiUrl + EndpointConfig.CAREERS_ID(id));
   }
}