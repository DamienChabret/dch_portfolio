import { Career } from "./Career";
import { Degree } from "./Degree";
import { Project } from "./Project";
import { ResumeCoordonate } from "./ResumeCoordonate";
import { Skill } from "./Skill";

export type ResumeStyle = 'Classic' | 'Styled';

export interface ResumeContent {
   name: string;
   description: string;
   projects: Project[];
   careers: Career[];
   degrees: Degree[];
   skills: Skill[];
   coordonate: ResumeCoordonate;
   style: ResumeStyle;
}