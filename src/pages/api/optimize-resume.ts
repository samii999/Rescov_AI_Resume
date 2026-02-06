import { NextApiRequest, NextApiResponse } from 'next';
import { generateAIResume } from '../../lib/geminiClient';

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const { resumeText, jobDescription, targetRole } = req.body;

    // Validate input
    if (!resumeText || resumeText.trim().length < 50) {
      return res.status(400).json({ 
        error: 'Resume text is required and must be at least 50 characters long' 
      });
    }

    // Call AI service using your aiClient
    const optimizedContent = await generateAIResume(
      resumeText.trim(),
      jobDescription?.trim() || '' // Make job description optional
    );

    // Calculate simple ATS score
    const atsScore = calculateATSScore(optimizedContent, jobDescription);
    
    // Generate suggestions
    const suggestions = generateSuggestions(optimizedContent);

    res.status(200).json({
      success: true,
      data: {
        optimizedContent,
        suggestions,
        atsScore
      }
    });

  } catch (error) {
    console.error('Resume optimization error:', error);
    
    res.status(500).json({ 
      error: error instanceof Error ? error.message : 'Failed to optimize resume' 
    });
  }
}

function calculateATSScore(content: string, jobDescription?: string): number {
  let score = 75; // Base score
  
  // Action verbs bonus
  const actionVerbs = ['achieved', 'managed', 'developed', 'improved', 'increased', 'reduced', 'led', 'created', 'implemented', 'optimized'];
  actionVerbs.forEach(verb => {
    if (content.toLowerCase().includes(verb)) score += 2;
  });
  
  // Quantifiable achievements bonus
  if (/\d+%|\$\d+|\d+ years|\d+ projects/.test(content)) score += 5;
  
  // Skills and keywords bonus
  const skillKeywords = ['javascript', 'python', 'react', 'node', 'aws', 'sql', 'java', 'html', 'css', 'git', 'docker', 'kubernetes'];
  skillKeywords.forEach(skill => {
    if (content.toLowerCase().includes(skill.toLowerCase())) score += 1;
  });
  
  // Job description keyword matching
  if (jobDescription && jobDescription.trim()) {
    const jobKeywords = extractKeywords(jobDescription);
    let matchCount = 0;
    jobKeywords.forEach(keyword => {
      if (content.toLowerCase().includes(keyword.toLowerCase())) {
        matchCount++;
        score += 3; // Bonus for each matching keyword
      }
    });
    
    // Extra bonus if good keyword match percentage
    if (jobKeywords.length > 0) {
      const matchPercentage = (matchCount / jobKeywords.length) * 100;
      if (matchPercentage > 50) score += 10;
      else if (matchPercentage > 30) score += 5;
    }
  }
  
  // Professional structure bonus
  if (content.includes('Summary') || content.includes('Experience') || content.includes('Education') || content.includes('Skills')) {
    score += 5;
  }
  
  // Length and completeness bonus
  const wordCount = content.split(/\s+/).length;
  if (wordCount > 200) score += 5;
  else if (wordCount > 100) score += 3;
  
  return Math.min(score, 100);
}

function extractKeywords(text: string): string[] {
  // Extract important keywords from job description
  const commonWords = ['the', 'and', 'or', 'but', 'in', 'on', 'at', 'to', 'for', 'of', 'with', 'by', 'is', 'are', 'was', 'were', 'be', 'been', 'have', 'has', 'had', 'do', 'does', 'did', 'will', 'would', 'could', 'should', 'may', 'might', 'can', 'must', 'shall', 'a', 'an', 'as', 'if', 'then', 'else', 'when', 'where', 'why', 'how', 'what', 'which', 'who', 'whom', 'whose', 'this', 'that', 'these', 'those', 'i', 'you', 'he', 'she', 'it', 'we', 'they', 'me', 'him', 'her', 'us', 'them', 'my', 'your', 'his', 'her', 'its', 'our', 'their'];
  
  const words = text.toLowerCase()
    .replace(/[^\w\s]/g, ' ')
    .split(/\s+/)
    .filter(word => word.length > 2 && !commonWords.includes(word));
  
  // Count word frequency
  const wordFreq: { [key: string]: number } = {};
  words.forEach(word => {
    wordFreq[word] = (wordFreq[word] || 0) + 1;
  });
  
  // Return most frequent words as keywords
  return Object.entries(wordFreq)
    .sort(([,a], [,b]) => b - a)
    .slice(0, 10)
    .map(([word]) => word);
}

function generateSuggestions(content: string): string[] {
  const suggestions: string[] = [];
  
  // Look for common improvement areas
  if (content.includes('quantifiable')) {
    suggestions.push('Added quantifiable achievements');
  }
  if (content.includes('action verb')) {
    suggestions.push('Used stronger action verbs');
  }
  if (content.includes('keyword')) {
    suggestions.push('Improved keyword optimization');
  }
  
  // Default suggestions
  if (suggestions.length === 0) {
    suggestions.push(
      'Enhanced with action verbs',
      'Optimized for ATS compatibility',
      'Improved professional tone'
    );
  }
  
  return suggestions;
}
