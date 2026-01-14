import { z } from "zod";

export const incidentSchema = z.object({
  title: z.string().min(1, "Title is required"),
  description: z.string().min(1, "Description is required"),
  category: z.enum(["Safety", "Maintenance"]),
  status: z.enum(["Open", "In Progress", "Success"]),
});

export type IncidentFormValues = z.infer<typeof incidentSchema>;
