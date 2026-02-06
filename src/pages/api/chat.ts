import type { NextApiRequest, NextApiResponse } from "next";
import { chatWithAI } from "@/lib/geminiClient";
import { trackServerGeminiRequest, getServerRequestStatus } from "@/utils/requestTracker";

type ResponseData = {
  response?: string;
  error?: string;
  remaining?: number;
  _requestTracking?: {
    count: number;
    remaining: number;
  };
};

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse<ResponseData>
) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  try {
    const { message, resumeContext, jobDescription, templateData } = req.body;
    
    console.log('Chat API request received:', {
      message: message?.substring(0, 100),
      hasResumeContext: !!resumeContext,
      hasJobDescription: !!jobDescription,
      hasTemplateData: !!templateData
    });

    // Track Gemini request
    const requestStatus = trackServerGeminiRequest();
    if (!requestStatus.success) {
      return res.status(429).json({ 
        error: "Daily Gemini API limit reached. Please try again tomorrow.",
        remaining: requestStatus.remaining 
      });
    }

    if (!message) {
      return res.status(400).json({ error: "Message is required" });
    }

    // Combine resume context and job description for comprehensive AI assistance
    let context = resumeContext || "";
    if (jobDescription && jobDescription.trim()) {
      context += context ? "\n\nTARGET JOB DESCRIPTION:\n" + jobDescription : jobDescription;
    }

    console.log('Calling chatWithAI with context length:', context.length);
    const response = await chatWithAI(message, context, templateData);
    console.log('chatWithAI response received, length:', response.length);

    // Get current server request status
    const serverStatus = getServerRequestStatus();

    return res.status(200).json({ 
      response,
      _requestTracking: {
        count: serverStatus.count,
        remaining: serverStatus.remaining
      }
    });
  } catch (error: any) {
    console.error("Chat API error:", error);
    console.error("Error details:", {
      message: error.message,
      stack: error.stack,
      name: error.name
    });
    return res.status(500).json({ 
      error: "Failed to get response from Gemini AI"
    });
  }
}
