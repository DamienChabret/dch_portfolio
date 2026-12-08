import { ProjectStatus } from "./ProjectStatus";
import { ProjectType } from "./ProjectType";

export interface Project {
   id: string;
   name: string;
   shortDescription: string;
   description: string;
   type: ProjectType;
   githubLink?: string;
   status?: ProjectStatus;
   images: string[];
}