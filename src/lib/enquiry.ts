export const services = ["AI Automation", "Web / Mobile App", "Cloud", "SEO & Marketing"] as const;
export const projectTypes = ["New project", "Improve an existing one"] as const;
export const budgets = ["Below ₹50,000", "₹50,000 - ₹2 lakh", "Above ₹2 lakh", "Not sure yet"] as const;
export const timelines = ["Within 1 month", "1-3 months", "More than 3 months"] as const;

export type Enquiry = {
  service: string;
  projectType: string;
  description: string;
  budget: string;
  timeline: string;
  name: string;
  email: string;
  company: string;
};

export const emptyEnquiry: Enquiry = {
  service: "",
  projectType: "",
  description: "",
  budget: "",
  timeline: "",
  name: "",
  email: "",
  company: "",
};

export const steps = ["Service", "Project", "Budget", "Contact", "Review"];