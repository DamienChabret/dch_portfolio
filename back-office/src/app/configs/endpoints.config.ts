export const EndpointConfig = {
  CAREERS: "api/career",
  CAREERS_ID : (id : string) : string => `api/career/${id}`,
  PROJECTS : "api/project",
  PROJECTS_ID : (id : string) : string => `api/project/${id}`,
  SKILLS: "api/skill",
  SKILLS_ID: (id: string) : string => `api/skill/${id}`,
  TOOLS: "api/tool",
  TOOL_ID: (id: string) : string => `api/tool/${id}`,
  DEGREE: "api/degree",
  DEGREE_ID: (id: string) : string => `api/degree/${id}`,
  GITHUB_SYNCHRONIZATION: "api/github/synchronize",
  RESUME_GENERATION: "api/resume/generate"
};