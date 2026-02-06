import { NextApiRequest, NextApiResponse } from 'next';
import { GoogleGenerativeAI } from '@google/generative-ai';
import { trackServerGeminiRequest, getServerRequestStatus } from '@/utils/requestTracker';

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || '');
const model = genAI.getGenerativeModel({ model: 'gemini-2.5-flash-lite' });

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    console.log('Parse resume API called');
    // Track Gemini request (parsing takes 3 requests)
    const requestStatus1 = trackServerGeminiRequest();
    const requestStatus2 = trackServerGeminiRequest();
    const requestStatus3 = trackServerGeminiRequest();
    
    console.log('Request status 1:', requestStatus1);
    console.log('Request status 2:', requestStatus2);
    console.log('Request status 3:', requestStatus3);
    
    if (!requestStatus1.success || !requestStatus2.success || !requestStatus3.success) {
      return res.status(429).json({ 
        error: "Daily Gemini API limit reached. Resume parsing requires 3 requests.",
        remaining: Math.min(requestStatus1.remaining, requestStatus2.remaining, requestStatus3.remaining)
      });
    }

    const { resumeText } = req.body;

    if (!resumeText || typeof resumeText !== 'string') {
      return res.status(400).json({ error: 'Resume text is required' });
    }

    const prompt = `
You are an expert resume parser. Parse the following resume text and extract all information into a structured JSON format.

Resume Text:
"""
${resumeText}
"""

Please extract and return a JSON object with the following structure:
{
  "personalInfo": {
    "fullName": "full name",
    "jobTitle": "job title",
    "email": "email address",
    "phone": "phone number",
    "location": "location",
    "website": "website URL",
    "linkedin": "LinkedIn URL",
    "github": "GitHub URL"
  },
  "summary": "professional summary or objective",
  "workExperience": [
    {
      "jobTitle": "job title",
      "company": "company name",
      "startDate": "start date",
      "endDate": "end date or 'Present'",
      "current": true/false,
      "description": ["achievement 1", "achievement 2", "achievement 3"]
    }
  ],
  "education": [
    {
      "degree": "degree name",
      "institution": "institution name",
      "graduationDate": "graduation date",
      "gpa": "GPA if available"
    }
  ],
  "skills": ["skill1", "skill2", "skill3"],
  "languages": [
    {
      "language": "language name",
      "proficiency": "proficiency level"
    }
  ],
  "projects": [
    {
      "name": "project name",
      "description": "project description",
      "technologies": ["tech1", "tech2"]
    }
  ]
}

CRITICAL SUMMARY RULES - READ CAREFULLY:
The summary MUST be ONLY about career identity and goals. ABSOLUTELY NO:

❌ FORBIDDEN CONTENT:
- Project names, apps, or systems
- Technologies, frameworks, tools
- Features, functionality, implementations
- Companies, organizations, dates
- Action verbs (developed, built, created, implemented)
- Technical achievements or metrics
- Any specific work described

✅ ALLOWED CONTENT:
- Career level (e.g., "Computer Science graduate", "Senior Developer") 
- Professional goals (e.g., "seeking internship opportunities", "looking to grow as")
- Professional identity (e.g., "passionate about web development", "dedicated to innovation")
- Industry focus (e.g., "full-stack development", "machine learning", "data science")

📝 SUMMARY FORMULA:
[CAREER LEVEL] + [PASSION/FOCUS] + [GOAL]

EXAMPLES:
✅ "Computer Science graduate passionate about full-stack development seeking internship opportunities"
✅ "Senior Software Engineer dedicated to building scalable solutions looking for leadership roles"
✅ "Entry-level developer with strong foundation in web development eager to contribute to innovative projects"

❌ "Developed issue-reporting app with React Native and Firebase" 
❌ "Experienced with Next.js, Node.js, and machine learning"
❌ "Built authentication systems and location services"

IF YOU FIND PROJECT CONTENT IN THE SUMMARY:
1. DELETE IT IMMEDIATELY
2. MOVE IT TO THE PROJECTS SECTION
3. REWRITE SUMMARY TO BE HIGH-LEVEL ONLY

Important guidelines:
1. Return ONLY valid JSON - no explanations or additional text
2. If a field is not found, use null or empty string/array
3. Clean up all text - remove extra commas, spaces, and formatting
4. For dates, use consistent format (e.g., "2020", "2020-2023", "2020 - Present")
5. For skills, return a clean array of individual skills
6. For work experience descriptions, return an array of achievement statements
7. Ensure all text is properly formatted and professional
8. Extract real information from the resume, don't make up data
9. Strictly enforce the summary rules above to keep it high-level only
`;

    const completion = await model.generateContent(prompt);
    const text = completion.response.text() || '';
    
    // Extract JSON from response
    const jsonMatch = text.match(/\{[\s\S]*\}/);
    if (!jsonMatch) {
      throw new Error('No JSON found in Gemini response');
    }
    
    let parsedData;
    try {
      parsedData = JSON.parse(jsonMatch[0]);
    } catch (parseError) {
      throw new Error('Invalid JSON in Gemini response');
    }
    
    // Clean and validate the data
    const cleanedData = validateAndCleanData(parsedData);
    
    // Get current server request status
    const serverStatus = getServerRequestStatus();
    
    res.status(200).json({
      ...cleanedData,
      _requestTracking: {
        count: serverStatus.count,
        remaining: serverStatus.remaining
      }
    });
    
  } catch (error) {
    console.error('Gemini API Error:', error);
    res.status(500).json({ 
      error: 'Failed to parse resume with Gemini AI',
      details: error instanceof Error ? error.message : 'Unknown error'
    });
  }
}

function validateAndCleanData(data: any) {
  const cleanText = (text: string): string => {
    if (!text) return '';
    
    return text
      .trim()
      // Remove extra commas and punctuation
      .replace(/,{2,}/g, ',')
      .replace(/\.{2,}/g, '.')
      // Fix spacing around punctuation
      .replace(/\s*,\s*/g, ', ')
      .replace(/\s*\.\s*/g, '. ')
      // Remove extra whitespace
      .replace(/\s+/g, ' ')
      // Remove special characters that might be parsing artifacts
      .replace(/[^\w\s\-\.\,\@\/\#\&\(\)\[\]\{\}:;'"<>]/g, '')
      .trim();
  };

  // Enhanced section validation
  const validateSection = (section: string, content: any): boolean => {
    if (!content) return false;
    if (Array.isArray(content)) return content.length > 0;
    if (typeof content === 'object') return Object.keys(content).length > 0;
    if (typeof content === 'string') return content.trim().length > 10;
    return false;
  };

  // Clean and validate personal info
  const personalInfo = {
    fullName: cleanText(data.personalInfo?.fullName || ''),
    jobTitle: cleanText(data.personalInfo?.jobTitle || ''),
    email: cleanText(data.personalInfo?.email || ''),
    phone: cleanText(data.personalInfo?.phone || ''),
    location: cleanText(data.personalInfo?.location || ''),
    website: cleanText(data.personalInfo?.website || ''),
    linkedin: cleanText(data.personalInfo?.linkedin || ''),
    github: cleanText(data.personalInfo?.github || '')
  };

  // Validate personal info has essential fields
  if (!personalInfo.fullName || personalInfo.fullName.length < 2) {
    personalInfo.fullName = 'Your Name';
  }
  if (!personalInfo.jobTitle) {
    personalInfo.jobTitle = 'Professional';
  }

  // Enhanced summary cleaning with strict project removal
  const summary = cleanSummary(data.summary || '');

  function cleanSummary(summary: string): string {
    if (!summary) return '';
    
    let cleaned = cleanText(summary);
    
    // Remove project-related content patterns
    const projectPatterns = [
      /developed.*?app/gi,
      /built.*?app/gi,
      /created.*?app/gi,
      /implemented.*?app/gi,
      /designed.*?app/gi,
      /final year project/gi,
      /react native/gi,
      /next\.?js/gi,
      /firebase/gi,
      /supabase/gi,
      /node\.?js/gi,
      /express\.?js/gi,
      /authentication/gi,
      /role-based access/gi,
      /location services/gi,
      /image classification/gi,
      /issue-reporting/gi,
      /\(.*?react.*?\)/gi,
      /\(.*?next.*?\)/gi,
      /\(.*?firebase.*?\)/gi,
      /\(.*?supabase.*?\)/gi,
      // Additional patterns to catch more project content
      /using.*?(react|node|firebase|supabase|javascript|typescript)/gi,
      /\(.*?(react|node|firebase|supabase|javascript|typescript).*?\)/gi,
      /built with.*?(react|node|firebase|supabase|javascript|typescript)/gi,
      /technologies?:.*?(react|node|firebase|supabase|javascript|typescript)/gi,
      /stack:.*?(react|node|firebase|supabase|javascript|typescript)/gi,
    ];
    
    projectPatterns.forEach(pattern => {
      cleaned = cleaned.replace(pattern, '');
    });
    
    // Clean up extra spaces, punctuation, and orphaned brackets
    cleaned = cleaned
      .replace(/\s+/g, ' ')
      .replace(/\s*[.,]\s*/g, '. ')
      .replace(/\.{2,}/g, '.')
      .replace(/,\s*$/, '')
      .replace(/^\s*,\s*/, '')
      // Remove orphaned parentheses and brackets
      .replace(/\(\s*\)/g, '')
      .replace(/\[\s*\]/g, '')
      .replace(/\{\s*\}/g, '')
      .replace(/\s*\(\s*[^)]*$/, '') // Remove incomplete opening parentheses
      .replace(/^[^)]*\)\s*/, '') // Remove incomplete closing parentheses
      .trim();
    
    // If summary is now too short or empty, provide a generic one based on career level
    if (cleaned.length < 20) {
      // Try to infer career level from job title
      const jobTitle = data.personalInfo?.jobTitle?.toLowerCase() || '';
      if (jobTitle.includes('senior') || jobTitle.includes('lead') || jobTitle.includes('principal')) {
        cleaned = "Senior Software Engineer dedicated to building scalable solutions looking for leadership roles";
      } else if (jobTitle.includes('junior') || jobTitle.includes('entry') || jobTitle.includes('associate')) {
        cleaned = "Entry-level developer with strong foundation in software engineering eager to contribute to innovative projects";
      } else if (jobTitle.includes('intern') || jobTitle.includes('trainee')) {
        cleaned = "Computer Science graduate seeking internship opportunities to grow as a full-stack developer";
      } else {
        cleaned = "Professional developer passionate about creating innovative solutions and seeking new challenges";
      }
    }
    
    return cleaned;
  }

  // Clean and validate work experience with better structure
  const workExperience = (data.workExperience || [])
    .map((job: any) => ({
      jobTitle: cleanText(job.jobTitle || ''),
      company: cleanText(job.company || ''),
      location: cleanText(job.location || ''),
      startDate: cleanText(job.startDate || ''),
      endDate: cleanText(job.endDate || ''),
      current: Boolean(job.current),
      description: (job.description || [])
        .map((desc: string) => cleanText(desc))
        .filter((desc: string) => desc && desc.length > 10)
        .slice(0, 5) // Limit to 5 bullet points max
    }))
    .filter((job: any) => job.jobTitle && job.company);

  // Clean and validate education with proper structure
  const education = (data.education || [])
    .map((edu: any) => ({
      degree: cleanText(edu.degree || ''),
      institution: cleanText(edu.institution || ''),
      location: cleanText(edu.location || ''),
      graduationDate: cleanText(edu.graduationDate || ''),
      gpa: cleanText(edu.gpa || '')
    }))
    .filter((edu: any) => edu.degree && edu.institution);

  // Enhanced skills processing
  const processSkills = (skills: any): { technical: string[], soft: string[] } => {
    if (Array.isArray(skills)) {
      // If it's already an array, categorize automatically
      const technical = skills.filter((skill: string) => 
        skill.match(/javascript|python|react|node|html|css|sql|mongodb|aws|docker|git|java|c\+\+|typescript|angular|vue|firebase|supabase|express|next\.js|react native|flutter|swift|kotlin|blockchain|machine learning|ai|data science|devops|kubernetes|terraform|jenkins|graphql|rest api|microservices|cloud|azure|gcp/i)
      );
      const soft = skills.filter((skill: string) => 
        !skill.match(/javascript|python|react|node|html|css|sql|mongodb|aws|docker|git|java|c\+\+|typescript|angular|vue|firebase|supabase|express|next\.js|react native|flutter|swift|kotlin|blockchain|machine learning|ai|data science|devops|kubernetes|terraform|jenkins|graphql|rest api|microservices|cloud|azure|gcp/i)
      );
      return {
        technical: technical.slice(0, 15),
        soft: soft.slice(0, 10)
      };
    } else if (skills.technical || skills.soft) {
      // If it's already categorized
      return {
        technical: (skills.technical || []).slice(0, 15),
        soft: (skills.soft || []).slice(0, 10)
      };
    } else {
      return { technical: [], soft: [] };
    }
  };

  const skills = processSkills(data.skills);

  // Clean languages
  const languages = (data.languages || [])
    .map((lang: any) => ({
      language: cleanText(lang.language || ''),
      proficiency: cleanText(lang.proficiency || '')
    }))
    .filter((lang: any) => lang.language && lang.proficiency)
    .slice(0, 5);

  // Enhanced projects section
  const projects = (data.projects || [])
    .map((project: any) => ({
      name: cleanText(project.name || ''),
      description: cleanText(project.description || ''),
      technologies: (project.technologies || [])
        .map((tech: string) => cleanText(tech))
        .filter((tech: string) => tech && tech.length > 1)
        .slice(0, 10)
    }))
    .filter((project: any) => project.name && project.description)
    .slice(0, 5);

  // Clean references
  const references = (data.references || [])
    .map((ref: any) => ({
      name: cleanText(ref.name || ''),
      title: cleanText(ref.title || ''),
      company: cleanText(ref.company || ''),
      phone: cleanText(ref.phone || ''),
      email: cleanText(ref.email || '')
    }))
    .filter((ref: any) => ref.name && ref.title && ref.company)
    .slice(0, 3);

  return {
    personalInfo,
    summary,
    workExperience,
    education,
    skills,
    languages,
    projects,
    references
  };
}
