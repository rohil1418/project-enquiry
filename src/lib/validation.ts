import { z } from "zod";
import { budgets, projectTypes, services, timelines } from "./enquiry";

export const stepSchemas = [
  z.object({
    service: z.enum(services, { message: "Please select a service" }),
  }),
  z.object({
    projectType: z.enum(projectTypes, { message: "Please select a project type" }),
    description: z.string().trim()
      .min(20, "Description must be at least 20 characters")
      .max(1000, "Description must be under 1000 characters"),
  }),
  z.object({
    budget: z.enum(budgets, { message: "Please select a budget" }),
    timeline: z.enum(timelines, { message: "Please select a timeline" }),
  }),
  z.object({
    name: z.string().trim().min(2, "Please enter your name").max(80, "Name is too long"),
    email: z.string().trim().email("Please enter a valid email"),
    company: z.string().trim().max(100, "Company name is too long"),
  }),
] as const;

export const enquirySchema = z.object({
  ...stepSchemas[0].shape,
  ...stepSchemas[1].shape,
  ...stepSchemas[2].shape,
  ...stepSchemas[3].shape,
});