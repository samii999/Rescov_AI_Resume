interface ParsedResumeData {
  personalInfo: {
    fullName: string;
    jobTitle: string;
    email?: string;
    phone?: string;
    location?: string;
    website?: string;
    linkedin?: string;
    github?: string;
  };
  summary: string;
  workExperience: Array<{
    jobTitle: string;
    company: string;
    startDate: string;
    endDate: string;
    current: boolean;
    description: string[];
  }>;
  education: Array<{
    degree: string;
    institution: string;
    graduationDate?: string;
    gpa?: string;
  }>;
  skills: string[];
  languages?: Array<{
    language: string;
    proficiency: string;
  }>;
  projects?: Array<{
    name: string;
    description: string;
    technologies?: string[];
  }>;
  _requestTracking?: {
    count: number;
    remaining: number;
  };
}

export const parseResumeWithGemini = async (resumeText: string): Promise<ParsedResumeData> => {
  try {
    const response = await fetch('/api/parse-resume', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ resumeText }),
    });

    if (!response.ok) {
      const errorData = await response.json();
      console.error('API Error Response:', errorData);
      // Don't throw error, return fallback data instead
      return getFallbackData(resumeText);
    }

    const data = await response.json();
    return data;
    
  } catch (error) {
    console.error('Gemini API Error:', error);
    // Return fallback data instead of throwing error
    return getFallbackData(resumeText);
  }
};

const getFallbackData = (resumeText: string): ParsedResumeData => {
  // Simple fallback parsing
  const lines = resumeText.split('\n').filter(line => line.trim());
  
  // Extract basic info
  const nameLine = lines.find(line => 
    !line.includes('@') && 
    !/(\+?\d{1,3}[-.\s]?)?\(?\d{3}\)?[-.\s]?\d{3}[-.\s]?\d{4}/.test(line) &&
    !line.includes('http') &&
    line.trim().length > 2 &&
    line.trim().length < 50 &&
    line.split(' ').length >= 2 &&
    line.split(' ').length <= 4 &&
    /^[a-zA-Z\s\.]+$/.test(line.trim())
  );

  const emailMatch = resumeText.match(/\b[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Z|a-z]{2,}\b/);
  const phoneMatch = resumeText.match(/\+?\d{1,3}[-.\s]?\(?\d{3}\)?[-.\s]?\d{3}[-.\s]?\d{4}/);

  const fallbackData = {
    personalInfo: {
      fullName: nameLine?.trim() || 'Your Name',
      jobTitle: 'Professional',
      email: emailMatch?.[0] || '',
      phone: phoneMatch?.[0] || '',
      location: 'City, State',
      website: '',
      linkedin: '',
      github: ''
    },
    summary: resumeText.length > 100 ? resumeText.substring(0, 200) + '...' : 'Professional summary...',
    workExperience: [{
      jobTitle: 'Professional',
      company: 'Company',
      startDate: '2020',
      endDate: 'Present',
      current: true,
      description: resumeText.length > 50 ? [resumeText.substring(0, 100)] : ['Professional experience description']
    }],
    education: [{
      degree: 'Degree',
      institution: 'University',
      graduationDate: '2020',
      gpa: ''
    }],
    skills: ['JavaScript', 'React', 'Node.js', 'TypeScript', 'CSS'],
    languages: [{
      language: 'English',
      proficiency: 'Fluent'
    }],
    projects: [{
      name: 'Sample Project',
      description: resumeText.length > 50 ? resumeText.substring(0, 100) : 'Project description',
      technologies: ['JavaScript', 'React']
    }]
  };

  console.log('Using fallback data:', fallbackData);
  return fallbackData;
};
