// src/api/optimize.ts
import type { NextApiRequest, NextApiResponse } from "next";
import { generateAIResume } from "@/lib/geminiClient";

type ResponseData = {
  optimizedResume?: string;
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
    const { resumeText, jobDescription } = req.body;

    if (!resumeText) {
      return res.status(400).json({ error: "Resume text is required" });
    }

    const optimizedResume = await generateAIResume(resumeText, jobDescription);

    return res.status(200).json({ optimizedResume });
  } catch (error: any) {
    console.error("Optimize API error:", error);
    return res.status(500).json({ error: "Failed to generate optimized resume with Gemini AI" });
  }
}
