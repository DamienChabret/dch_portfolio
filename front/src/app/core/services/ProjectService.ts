import { Injectable } from "@angular/core";
import { EndpointConfig } from "app/configs/endpoints.config";
import { environment } from "@environments/environment";
import {Project} from "app/shared/models/Project";
import { fetchJson } from "./api-response";

@Injectable({providedIn: 'root'})
export class ProjectService {
    public getAll() : Promise<Project[]> {
        return fetchJson<Project[]>(environment.apiUrl + EndpointConfig.PROJECTS);
    }
    
    public getById(id: string) : Promise<Project> {
        return fetchJson<Project>(environment.apiUrl + EndpointConfig.PROJECTS_ID(id));
    }
}