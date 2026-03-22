import { CountryCode } from "./types";
import { CalcInputs, CalcOutputs } from "./calculators";

export type CostRange = { min: number; max: number };

export type CalculationRecord = {
  id: string; // e.g., 'conc_001'
  timestamp: number;
  inputs: CalcInputs;
  outputs: CalcOutputs;
  cost_estimate?: CostRange;
};

export type Project = {
  id: string; // uuid
  name: string;
  created: number;
  country: CountryCode;
  calculations: CalculationRecord[];
  total_cost_estimate: CostRange;
  last_modified: number;
};

export function generateUUID() {
  return 'proj_' + Math.random().toString(36).substr(2, 9);
}

export function saveProject(project: Project) {
  if (typeof window === "undefined") return;
  const projects = getProjects();
  const existing = projects.findIndex(p => p.id === project.id);
  
  if (existing >= 0) projects[existing] = project;
  else projects.push(project);
  
  localStorage.setItem("buildcalcpro_projects", JSON.stringify(projects));
}

export function getProjects(): Project[] {
  if (typeof window === "undefined") return [];
  const stored = localStorage.getItem("buildcalcpro_projects");
  return stored ? JSON.parse(stored) : [];
}

export function getProjectById(id: string): Project | undefined {
  return getProjects().find(p => p.id === id);
}

// Encode state into Base64 for Share URLs (Tier 2 Virality Hook)
export function encodeProjectForURL(project: Project): string {
  const jsonStr = JSON.stringify(project);
  return Buffer.from(jsonStr).toString("base64");
}

export function decodeProjectFromURL(base64: string): Project | null {
  try {
    const jsonStr = Buffer.from(base64, "base64").toString("utf-8");
    return JSON.parse(jsonStr) as Project;
  } catch (err) {
    console.error("Failed to decode URL project state:", err);
    return null;
  }
}
