import type { PortfolioData } from "@/types";
import portfolio from "./portfolio.json";

const defaults = portfolio as PortfolioData;

export const PERSONAL_INFO = defaults.personalInfo;
export const SKILLS = defaults.skills;
export const STACK = defaults.stack;
export const CATEGORIZED_STACK = defaults.categorizedStack!;
export const PROJECTS = defaults.projects;
export const EDUCATION = defaults.education;
export const CREDENTIALS = defaults.credentials;
