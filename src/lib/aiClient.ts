// src/lib/aiClient.ts
// AI functionality has been removed

interface AIResponse {
  generated_text: string;
}

export async function generateAIResume(
  resumeText: string,
  jobDescription: string
): Promise<string> {
  throw new Error('AI resume optimization service is currently unavailable.');
}

export async function generateCoverLetter(
  resumeText: string,
  jobDescription: string,
  companyName?: string
): Promise<string> {
  throw new Error('AI cover letter generation service is currently unavailable.');
}
