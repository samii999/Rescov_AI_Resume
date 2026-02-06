// This file is no longer needed - PDF extraction has been removed
// Keeping this file for reference in case we want to add PDF support back later

import { ResumeData } from './pdfExtractor';

interface UserInput {
  name?: string;
  email?: string;
  phone?: string;
  location?: string;
  skills?: string[];
  summary?: string;
  experience?: { title: string; company: string; start: string; end: string; desc: string }[];
  education?: { degree: string; school: string; year: string }[];
  jobDescription?: string;
}

// Placeholder function - no longer used
export const mergeResumeData = (pdfData: ResumeData, userInput: UserInput): ResumeData => {
  throw new Error("Resume merger has been disabled. Please use text input instead.");
};
