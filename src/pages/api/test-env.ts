// src/pages/api/test-env.ts
import type { NextApiRequest, NextApiResponse } from "next";

type ResponseData = {
  envVars: {
    NODE_ENV: string;
    GEMINI_API_KEY_SET: boolean;
    GEMINI_API_KEY_LENGTH: number;
  };
  error?: string;
};

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse<ResponseData>
) {
  try {
    const envVars = {
      NODE_ENV: process.env.NODE_ENV || 'undefined',
      GEMINI_API_KEY_SET: !!process.env.GEMINI_API_KEY,
      GEMINI_API_KEY_LENGTH: process.env.GEMINI_API_KEY?.length || 0
    };

    console.log('Environment variables check:', envVars);

    return res.status(200).json({ envVars });
  } catch (error: any) {
    console.error("Test env error:", error);
    return res.status(500).json({ 
      envVars: {
        NODE_ENV: 'error',
        GEMINI_API_KEY_SET: false,
        GEMINI_API_KEY_LENGTH: 0
      },
      error: error.message 
    });
  }
}
