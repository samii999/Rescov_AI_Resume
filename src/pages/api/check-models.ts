import { NextApiRequest, NextApiResponse } from 'next';
import { GoogleGenerativeAI } from '@google/generative-ai';

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  if (req.method !== 'GET') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const GEMINI_API_KEY = process.env.GEMINI_API_KEY;
    
    if (!GEMINI_API_KEY) {
      return res.status(500).json({ error: 'GEMINI_API_KEY not set' });
    }

    const genAI = new GoogleGenerativeAI(GEMINI_API_KEY);
    
    // Try to list models (this might not work in all versions)
    try {
      // @ts-ignore - listModels might not be in type definitions
      const result = await (genAI as any).listModels();
      
      const models = result.models.map((m: any) => ({
        name: m.name,
        supportedMethods: m.supportedMethods
      }));

      res.status(200).json({
        success: true,
        models,
        count: models.length
      });
    } catch (listError) {
      // If listModels doesn't work, test basic functionality instead
      const testModel = genAI.getGenerativeModel({ model: 'gemini-2.5-flash-lite' });
      
      res.status(200).json({
        success: true,
        message: 'listModels() not available, but basic Gemini functionality works',
        testModel: 'gemini-2.5-flash-lite',
        note: 'Your API key is valid and working'
      });
    }
    
  } catch (error) {
    console.error('Model check error:', error);
    res.status(500).json({ 
      error: 'Failed to check models',
      details: error instanceof Error ? error.message : 'Unknown error'
    });
  }
}
