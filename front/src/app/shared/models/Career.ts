import { CareerContext } from "./CareerContext";

export interface Career {
   id: string;
   name: string;
   shortDescription: string;
   place: string;
   beginDate: Date;
   endDate?: Date;
   description: string;
   context: CareerContext
}