// src/lib/geminiClient.ts - Server side only
import { GoogleGenerativeAI } from '@google/generative-ai';

// This should only be used on the server side
const GEMINI_API_KEY = process.env.GEMINI_API_KEY;

if (!GEMINI_API_KEY) {
  console.error('GEMINI_API_KEY is not set in environment variables');
  throw new Error('GEMINI_API_KEY is not set in environment variables');
}

const genAI = new GoogleGenerativeAI(GEMINI_API_KEY);
const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash-lite" });

// Model Spy - Check available models
async function checkActiveModels() {
  try {
    // Note: listModels() might not be available in all versions
    // @ts-ignore - listModels might not be in the type definitions
    const result = await (genAI as any).listModels();
    console.log("Your Active Models:");
    result.models.forEach((m: any) => {
      // This logs the model ID and what it can do (e.g., generateContent)
      console.log(`- ${m.name} [Supports: ${m.supportedMethods.join(', ')}]`);
    });
  } catch (error) {
    console.error('Error checking models:', error);
  }
}

// Uncomment to run model spy (for debugging)
// checkActiveModels();

export async function generateAIResume(
  resumeText: string,
  jobDescription?: string
): Promise<string> {
  try {
    let prompt = `You are an expert resume writer. Optimize this resume:

RESUME:
${resumeText}`;

    if (jobDescription && jobDescription.trim()) {
      prompt += `\n\nTARGET JOB DESCRIPTION:\n${jobDescription}\n\nPlease optimize the resume to match this job description by:
1. Aligning skills and experience with job requirements
2. Using relevant keywords from the job description
3. Highlighting matching qualifications
4. Tailoring achievements to job needs`;
    } else {
      prompt += `\n\nPlease optimize this resume by:
1. Using strong action verbs
2. Adding quantifiable achievements
3. Improving clarity and impact
4. Making it ATS-friendly
5. Enhancing professional tone`;
    }

    prompt += `\n\nOPTIMIZED RESUME:`;

    const result = await model.generateContent(prompt);
    const response = await result.response;
    return response.text();
  } catch (error) {
    console.error("Gemini AI generation error:", error);
    throw new Error(`Failed to generate optimized resume with Gemini AI: ${error instanceof Error ? error.message : 'Unknown error'}`);
  }
}

export async function generateCoverLetter(
  resumeText: string,
  jobDescription: string,
  companyName?: string
): Promise<string> {
  try {
    const prompt = `You are an expert cover letter writer. Write a professional cover letter based on:

RESUME:
${resumeText}

JOB DESCRIPTION:
${jobDescription}
${companyName ? `COMPANY: ${companyName}` : ''}

Write a compelling cover letter that:
1. Connects experience to job requirements
2. Shows enthusiasm for the role
3. Highlights key achievements
4. Is professional and concise (3-4 paragraphs)

COVER LETTER:`;

    const result = await model.generateContent(prompt);
    const response = await result.response;
    return response.text();
  } catch (error) {
    console.error("Cover letter generation error:", error);
    throw new Error(`Failed to generate cover letter with Gemini AI: ${error instanceof Error ? error.message : 'Unknown error'}`);
  }
}

export async function chatWithAI(
  message: string,
  resumeContext?: string,
  templateData?: any
): Promise<string> {
  try {
    let prompt = `You are an expert resume assistant helping a user improve their resume. You have access to their current template data and can make real-time edits.

RESPONSE FORMATTING RULES:
- Use emojis to make responses engaging (✅, 🎯, 💡, 📝, etc.)
- Use clear headings with markdown formatting
- Use bullet points (•) for lists instead of long paragraphs
- Keep paragraphs short (2-3 sentences max)
- Use bold text for important points
- Use numbered lists for steps
- Add relevant separators like "---" between sections
- Make responses scannable and easy to understand

TEMPLATE EDITING CAPABILITIES:
You can modify the user's resume in real-time by responding with JSON changes. When you want to make changes to the template, use this format:

\`\`\`json
{
  "type": "template_edit",
  "changes": {
    "personalInfo": {
      "fullName": "New Name",
      "jobTitle": "New Job Title"
    },
    "summary": "Updated summary text",
    "workExperience": [
      {
        "jobTitle": "Senior Developer",
        "company": "Tech Company",
        "startDate": "2020",
        "endDate": "Present",
        "current": true,
        "description": ["• Led development team", "• Improved performance by 40%"]
      }
    ],
    "skills": {
      "technical": ["JavaScript", "React", "Node.js"],
      "soft": ["Leadership", "Communication"]
    }
  }
}
\`\`\`

Only use JSON format when you need to make specific changes to the template data. For general advice, use normal text formatting.`;

    if (templateData) {
      prompt += `\n\nCURRENT TEMPLATE DATA:\n${JSON.stringify(templateData, null, 2)}`;
    }
    
    if (resumeContext) {
      prompt += `\n\nUSER'S RESUME TEXT:\n${resumeContext}`;
    }
    
    prompt += `\n\nUSER MESSAGE: ${message}

Please provide helpful advice. If you want to make changes to their template, use the JSON format shown above. Otherwise, respond with normal formatted text.`;

    const result = await model.generateContent(prompt);
    const response = await result.response;
    return response.text();
  } catch (error) {
    console.error("Chat AI error:", error);
    throw new Error(`Failed to get response from Gemini AI: ${error instanceof Error ? error.message : 'Unknown error'}`);
  }
}
