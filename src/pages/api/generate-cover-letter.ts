import { NextApiRequest, NextApiResponse } from 'next';
import { generateCoverLetter } from '../../lib/geminiClient';

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const { resumeText, jobDescription, companyName } = req.body;

    // Validate input
    if (!resumeText || resumeText.trim().length < 50) {
      return res.status(400).json({ 
        error: 'Resume text is required and must be at least 50 characters long' 
      });
    }

    if (!jobDescription || jobDescription.trim().length < 30) {
      return res.status(400).json({ 
        error: 'Job description is required and must be at least 30 characters long' 
      });
    }

    // Call AI service using your aiClient
    const optimizedContent = await generateCoverLetter(
      resumeText.trim(),
      jobDescription.trim(),
      companyName?.trim()
    );

    res.status(200).json({
      success: true,
      data: {
        optimizedContent,
        suggestions: [
          'Personalized for the job description',
          'Highlights key achievements',
          'Professional and engaging tone',
          'Concise and impactful'
        ]
      }
    });

  } catch (error) {
    console.error('Cover letter generation error:', error);
    
    res.status(500).json({ 
      error: error instanceof Error ? error.message : 'Failed to generate cover letter' 
    });
  }
}
