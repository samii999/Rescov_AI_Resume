// src/pages/api/cover-letter.ts
import type { NextApiRequest, NextApiResponse } from "next";
import { generateCoverLetter } from "@/lib/geminiClient";

type ResponseData = {
  coverLetter?: string;
  error?: string;
};

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse<ResponseData>
) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  try {
    const { resumeText, jobDescription, companyName } = req.body;

    if (!resumeText || !jobDescription) {
      return res.status(400).json({ error: "Resume text and job description are required" });
    }

    const coverLetter = await generateCoverLetter(resumeText, jobDescription, companyName);

    return res.status(200).json({ coverLetter });
  } catch (error: any) {
    console.error("Cover letter API error:", error);
    return res.status(500).json({ error: "Failed to generate cover letter with Gemini AI" });
  }
}
