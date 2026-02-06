import { NextApiRequest, NextApiResponse } from 'next';
import { GoogleGenerativeAI } from '@google/generative-ai';

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || '');
const model = genAI.getGenerativeModel({ model: 'gemini-2.5-flash-lite' });

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const { resumeText, jobDescription, userRequest, currentData } = req.body;

    // Validate input
    if (!resumeText || resumeText.trim().length < 50) {
      return res.status(400).json({ 
        error: 'Resume text is required and must be at least 50 characters long' 
      });
    }

    if (!userRequest || userRequest.trim().length < 5) {
      return res.status(400).json({ 
        error: 'User request is required' 
      });
    }

    // Determine which field to edit based on user request
    const field = detectFieldFromRequest(userRequest);
    
    // Create specific prompt for field editing
    const prompt = createFieldEditPrompt(userRequest, resumeText, jobDescription, field, currentData);

    // Call AI to edit the specific field using Gemini
    const result = await model.generateContent(prompt);
    const response = await result.response;
    const editedContent = response.text();

    res.status(200).json({
      success: true,
      data: {
        field,
        content: editedContent.trim()
      }
    });

  } catch (error) {
    console.error('Field editing error:', error);
    
    res.status(500).json({ 
      error: error instanceof Error ? error.message : 'Failed to edit resume field' 
    });
  }
}

function detectFieldFromRequest(userRequest: string): string {
  const lowerRequest = userRequest.toLowerCase();
  
  if (lowerRequest.includes('name')) return 'name';
  if (lowerRequest.includes('summary') || lowerRequest.includes('objective')) return 'summary';
  if (lowerRequest.includes('experience') || lowerRequest.includes('work')) return 'experience';
  if (lowerRequest.includes('education') || lowerRequest.includes('academic')) return 'education';
  if (lowerRequest.includes('skill') || lowerRequest.includes('technical')) return 'skills';
  if (lowerRequest.includes('title') || lowerRequest.includes('position')) return 'title';
  if (lowerRequest.includes('email')) return 'email';
  if (lowerRequest.includes('phone')) return 'phone';
  
  return 'summary'; // Default
}

function createFieldEditPrompt(userRequest: string, resumeText: string, jobDescription: string, field: string, currentData: any): string {
  let prompt = `You are an expert resume writer. The user wants to edit their resume. 

USER REQUEST: "${userRequest}"

CURRENT RESUME:
${resumeText}`;

  if (jobDescription) {
    prompt += `\n\nTARGET JOB DESCRIPTION:\n${jobDescription}`;
  }

  prompt += `\n\nCURRENT ${field.toUpperCase()}:
${currentData?.[field] || 'Not provided'}`;

  prompt += `\n\nPlease provide an improved ${field} that:
1. Addresses the user's specific request
2. Is professional and well-written
3. Matches the job requirements if provided
4. Uses strong action verbs and quantifiable results
5. Is concise and impactful

IMPROVED ${field.toUpperCase()}:`;

  return prompt;
}
