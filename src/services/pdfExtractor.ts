// This file is no longer needed - PDF extraction has been removed
// Keeping this file for reference in case we want to add PDF support back later

export interface ResumeData {
  text: string;
  structured?: {
    name?: string;
    email?: string;
    phone?: string;
    location?: string;
    skills?: string[];
    summary?: string;
    experience?: { title: string; company: string; start: string; end: string; desc: string }[];
    education?: { degree: string; school: string; year: string }[];
  };
}

// Placeholder function - no longer used
export async function extractPDFText(file: File): Promise<ResumeData> {
  throw new Error("PDF extraction has been disabled. Please use text input instead.");
}
