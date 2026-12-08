import { CareerContext } from "./CareerContext";

export interface Career {
   id?: string;
   name: string;
   shortDescription: string;
   description: string;
   place: string;
   beginDate: Date;
   endDate?: Date;
   context: CareerContext;
   tools?: { id: string; name: string; description: string }[];
   skills?: { id: string; name: string }[];
}