export const RoutesConfig = {
  HOME: "/",
  PROJECTS: "/projects",
  PROJECT: (id: string) : string => `/projects/${id}`,
  CAREER: "/career",
  CONTACT: "/contact"
};