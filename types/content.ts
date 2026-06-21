import type { LucideIcon } from "lucide-react";

export type Program = {
  id: string;
  title: string;
  category: "Technology" | "Business" | "Data";
  eyebrow: string;
  outcome: string;
  demand: string;
  skills: string[];
  roles: string[];
  projects: string[];
  internship: string;
  proof: string;
  readiness: number;
  icon: LucideIcon;
  accent: "blue" | "teal" | "gold";
};

export type PlacementMetric = {
  label: string;
  value: number;
  prefix?: string;
  suffix?: string;
  decimals?: number;
  detail: string;
};

export type SuccessStory = {
  name: string;
  program: string;
  role: string;
  company: string;
  quote: string;
  initials: string;
};

export type PipelineStep = {
  label: string;
  description: string;
  icon: LucideIcon;
};

export type Feature = {
  title: string;
  description: string;
  icon: LucideIcon;
};

export type Testimonial = {
  quote: string;
  name: string;
  role: string;
  type: "Student" | "Parent" | "Alumni";
};

export type StudentTestimonial = {
  name: string;
  program: string;
  quote: string;
  achievement: string;
  role: string;
  initials: string;
  imageIndex: number;
};

export type ParentTestimonial = {
  name: string;
  childInfo: string;
  quote: string;
  emphasis: string;
  initials: string;
};

export type AlumniStory = {
  name: string;
  role: string;
  company: string;
  program: string;
  summary: string;
  milestone: string;
  initials: string;
  year: number;
};

export type TrustMetric = {
  label: string;
  value: number;
  prefix?: string;
  suffix?: string;
  decimals?: number;
  detail: string;
  icon: LucideIcon;
};

export type AccreditationItem = {
  name: string;
  issuer: string;
  description: string;
  icon: LucideIcon;
  type: "accreditation" | "award" | "recognition" | "compliance";
  year: string;
};

export type CampusStory = {
  title: string;
  description: string;
  icon: LucideIcon;
  color: "blue" | "teal" | "gold" | "purple" | "rose" | "emerald" | "indigo" | "amber";
  size: "sm" | "md" | "lg" | "xl";
};

export type FacultyProfile = {
  name: string;
  title: string;
  qualifications: string;
  experience: string;
  achievements: string[];
  focus: string;
  initials: string;
  icon: LucideIcon;
};

export type ScholarshipOption = {
  title: string;
  description: string;
  benefits: string[];
  icon: LucideIcon;
  highlight?: boolean;
};

export type StudentLifeItem = {
  title: string;
  description: string;
  icon: LucideIcon;
  tags: string[];
};

export type EventItem = {
  title: string;
  description: string;
  date: string;
  category: "workshop" | "guest-session" | "hackathon" | "competition" | "cultural";
  icon: LucideIcon;
};
