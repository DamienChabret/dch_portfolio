export const EndpointConfig = {
  CONTACT: "/api/contact",
  CAREERS: "/api/career",
  CAREERS_ID : (id : string) : string => `/api/career/${id}`,
  PROJECTS : "/api/project",
  PROJECTS_ID : (id : string) : string => `/api/project/${id}`,
};