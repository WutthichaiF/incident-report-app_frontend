export type IncidentCategory = "Safety" | "Maintenance";
export type IncidentStatus = "Open" | "In Progress" | "Success";

export type Incident = {
  id: string;
  title: string;
  description: string;
  category: IncidentCategory;
  status: IncidentStatus;
  createdAt: string; 
};