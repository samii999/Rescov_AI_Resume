import React, { useState, useEffect } from 'react';
import { Creative1, Creative2, Modern1, Modern2, Professional1, Professional2 } from './templates';
import { parseResumeWithGemini } from '../services/geminiService';

// TSX Template Data Interface
interface TSXTemplateData {
  personalInfo: {
    fullName: string;
    jobTitle: string;
    email?: string;
    phone?: string;
    location?: string;
    website?: string;
    linkedin?: string;
    github?: string;
    portfolio?: string;
  };
  summary: string;
  workExperience: Array<{
    jobTitle: string;
    company: string;
    location?: string;
    startDate?: string;
    endDate?: string;
    current?: boolean;
    description: string[];
  }>;
  education: Array<{
    degree: string;
    institution: string;
    location?: string;
    startDate?: string;
    endDate?: string;
    graduationDate?: string;
    gpa?: string;
  }>;
  skills: {
    technical: string[];
    soft: string[];
  } | string[];
  languages?: Array<{
    language: string;
    proficiency: string;
  }>;
  projects?: Array<{
    name: string;
    description: string;
    technologies?: string[];
  }>;
  references?: Array<{
    name: string;
    title: string;
    company: string;
    phone?: string;
    email?: string;
  }>;
}

interface TSXTemplateLoaderProps {
  selectedTemplate: string;
  resumeText: string;
  externalData?: TSXTemplateData | null;
  onDataChange?: (data: TSXTemplateData) => void;
  onRequestTracking?: (tracking: { count: number; remaining: number }) => void;
}

const getDefaultData = (templateId?: string): TSXTemplateData => {
  // Templates that expect simple array format
  const simpleArrayTemplates = ['modern2', 'professional2'];
  
  return {
    personalInfo: {
      fullName: 'Your Name',
      jobTitle: 'Professional',
      email: 'email@example.com',
      phone: '+1 (555) 123-4567',
      location: 'City, State'
    },
    summary: 'Professional summary...',
    workExperience: [],
    education: [],
    skills: (templateId && simpleArrayTemplates.includes(templateId)) ? [] : { technical: [], soft: [] },
    references: []
  };
};

const TSXTemplateLoader: React.FC<TSXTemplateLoaderProps> = ({ selectedTemplate, resumeText, externalData, onDataChange, onRequestTracking }) => {
  const [TemplateComponent, setTemplateComponent] = useState<React.ComponentType<{ data: TSXTemplateData }> | null>(null);
  const [templateData, setTemplateData] = useState<TSXTemplateData>(externalData || getDefaultData(selectedTemplate));
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string>('');

  // Notify parent when data changes
  useEffect(() => {
    if (onDataChange && templateData) {
      onDataChange(templateData);
    }
  }, [templateData, onDataChange]);

  useEffect(() => {
    let isMounted = true;
    
    const parseAsync = async () => {
      if (isMounted) {
        if (externalData) {
          console.log('Using external data:', externalData);
          setTemplateData(externalData);
          setLoading(false);
        } else {
          console.log('Parsing resume text:', resumeText);
          await parseResumeText(resumeText);
        }
      }
    };
    
    parseAsync();
    
    return () => {
      isMounted = false;
    };
  }, [resumeText, externalData]);

  useEffect(() => {
    loadTemplate();
  }, [selectedTemplate]);

  const parseResumeText = async (text: string) => {
    if (!text || text.trim().length < 10) {
      setTemplateData(getDefaultData(selectedTemplate));
      setLoading(false);
      return;
    }

    try {
      setLoading(true);
      setError('');
      
      // Use Gemini API for intelligent parsing
      const geminiData = await parseResumeWithGemini(text);
      
      // Update request tracking if available
      if (geminiData._requestTracking && onRequestTracking) {
        onRequestTracking({
          count: geminiData._requestTracking.count,
          remaining: geminiData._requestTracking.remaining
        });
      }
      
      // Convert Gemini data to our template format with comprehensive mapping
      const parsed = getDefaultData(selectedTemplate);
      
      // Helper function to sanitize text
      const sanitizeText = (text: any): string => {
        if (!text) return '';
        if (typeof text !== 'string') return String(text);
        return text.trim().replace(/\s+/g, ' ').replace(/[^\w\s\-\.\,\@\/\#\&\(\)\[\]\{\}:;'"<>]/g, '');
      };
      
      // Enhanced personal info mapping with validation
      parsed.personalInfo = {
        fullName: sanitizeText(geminiData.personalInfo.fullName) || 'Your Name',
        jobTitle: sanitizeText(geminiData.personalInfo.jobTitle) || 'Professional',
        email: sanitizeText(geminiData.personalInfo.email) || '',
        phone: sanitizeText(geminiData.personalInfo.phone) || '',
        location: sanitizeText(geminiData.personalInfo.location) || 'City, State',
        website: sanitizeText(geminiData.personalInfo.website) || '',
        linkedin: sanitizeText(geminiData.personalInfo.linkedin) || '',
        github: sanitizeText(geminiData.personalInfo.github) || '',
        portfolio: sanitizeText((geminiData.personalInfo as any).portfolio) || ''
      };
      
      // Enhanced summary mapping with fallback
      parsed.summary = sanitizeText(geminiData.summary) || 'Professional summary highlighting key skills and career objectives.';
      
      // Enhanced work experience mapping with proper structure
      if (geminiData.workExperience && geminiData.workExperience.length > 0) {
        parsed.workExperience = geminiData.workExperience.map((job: any) => ({
          jobTitle: sanitizeText(job.jobTitle) || 'Position',
          company: sanitizeText(job.company) || 'Company',
          location: sanitizeText((job as any).location) || 'Location',
          startDate: sanitizeText(job.startDate) || 'Start Date',
          endDate: sanitizeText(job.endDate) || 'End Date',
          current: Boolean(job.current),
          description: Array.isArray(job.description) 
            ? job.description.map((desc: string) => sanitizeText(desc)).filter((desc: string) => desc && desc.length > 5)
            : [sanitizeText(job.description)].filter((desc: string) => desc && desc.length > 5)
        })).filter((job: any) => job.jobTitle && job.company);
      }
      
      // Enhanced education mapping with complete structure
      if (geminiData.education && geminiData.education.length > 0) {
        parsed.education = geminiData.education.map((edu: any) => ({
          degree: sanitizeText(edu.degree) || 'Degree',
          institution: sanitizeText(edu.institution) || 'Institution',
          location: sanitizeText((edu as any).location) || 'Location',
          startDate: sanitizeText((edu as any).startDate) || '',
          endDate: sanitizeText((edu as any).endDate) || '',
          graduationDate: sanitizeText(edu.graduationDate) || (edu as any).startDate || 'Graduation Date',
          gpa: sanitizeText(edu.gpa) || ''
        })).filter((edu: any) => edu.degree && edu.institution);
      }
      
      // Enhanced skills mapping with proper categorization
      const skills = transformSkills(geminiData.skills, selectedTemplate, sanitizeText);
      parsed.skills = skills;
      
      // Map languages if available
      if ((geminiData as any).languages && (geminiData as any).languages.length > 0) {
        parsed.languages = (geminiData as any).languages.map((lang: any) => ({
          language: sanitizeText(lang.language) || 'Language',
          proficiency: sanitizeText(lang.proficiency) || 'Proficiency'
        })).filter((lang: any) => lang.language);
      }
      
      // Map projects if available
      if ((geminiData as any).projects && (geminiData as any).projects.length > 0) {
        parsed.projects = (geminiData as any).projects.map((project: any) => ({
          name: sanitizeText(project.name) || 'Project Name',
          description: sanitizeText(project.description) || 'Project description',
          technologies: Array.isArray(project.technologies) 
            ? project.technologies.map((tech: string) => sanitizeText(tech)).filter((tech: string) => tech && tech.length > 1)
            : []
        })).filter((project: any) => project.name && project.description);
      }
      
      // Map references if available
      if ((geminiData as any).references && (geminiData as any).references.length > 0) {
        parsed.references = (geminiData as any).references.map((ref: any) => ({
          name: sanitizeText(ref.name) || 'Reference Name',
          title: sanitizeText(ref.title) || 'Title',
          company: sanitizeText(ref.company) || 'Company',
          phone: sanitizeText(ref.phone) || '',
          email: sanitizeText(ref.email) || ''
        })).filter((ref: any) => ref.name && ref.title && ref.company);
      }
      
      // Set the template data
      setTemplateData(parsed);
      setLoading(false);
      
    } catch (error) {
      console.error('AI parsing failed:', error);
      setError('AI parsing failed. Using basic parsing instead...');
      
      // Fallback to basic parsing after a short delay
      setTimeout(() => {
        try {
          fallbackParsing(text);
        } catch (fallbackError) {
          console.error('Fallback parsing also failed:', fallbackError);
          // Use default data as last resort
          setTemplateData(getDefaultData(selectedTemplate));
          setLoading(false);
          setError('Using default resume data. Please check your resume format.');
        }
      }, 1000);
    }
  };

  const fallbackParsing = (text: string) => {
    // Use the original parsing logic as fallback
    const lines = text.split('\n').filter((line: string) => line.trim());
    const parsed = getDefaultData(selectedTemplate);

    // Extract Name
    const nameLine = lines.find((line: string) => 
      !line.includes('@') && 
      !/(\+?\d{1,3}[-.\s]?)?\(?\d{3}\)?[-.\s]?\d{3}[-.\s]?\d{4}/.test(line) &&
      !line.includes('http') &&
      line.trim().length > 2 &&
      line.trim().length < 50 &&
      line.split(' ').length >= 2 &&
      line.split(' ').length <= 4 &&
      /^[a-zA-Z\s\.]+$/.test(line.trim())
    );
    if (nameLine) {
      parsed.personalInfo.fullName = nameLine.trim();
    }

    // Extract Email
    const emailMatch = text.match(/\b[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Z|a-z]{2,}\b/);
    if (emailMatch) {
      parsed.personalInfo.email = emailMatch[0];
    }

    // Extract Phone
    const phoneMatch = text.match(/\+?\d{1,3}[-.\s]?\(?\d{3}\)?[-.\s]?\d{3}[-.\s]?\d{4}/);
    if (phoneMatch) {
      parsed.personalInfo.phone = phoneMatch[0];
    }

    setTemplateData(parsed);
    setLoading(false);
  };

  // Enhanced skills transformation function
  const transformSkills = (skills: any, templateId: string, sanitizeFn: (text: any) => string): any => {
    if (!skills) return templateId === 'modern2' || templateId === 'professional2' ? [] : { technical: [], soft: [] };
    
    // Handle different skill formats
    let allSkills: string[] = [];
    if (Array.isArray(skills)) {
      allSkills = skills;
    } else if (skills.technical && skills.soft) {
      // Already in technical/soft format
      return skills;
    } else if (typeof skills === 'object') {
      // Extract all skills from object
      allSkills = Object.values(skills).flat().filter((skill: any) => typeof skill === 'string');
    }
    
    // Clean and filter skills
    allSkills = allSkills
      .map((skill: string) => sanitizeFn(skill))
      .filter((skill: string) => skill && skill.length > 1 && skill.length < 50);
    
    // Remove duplicates
    allSkills = [...new Set(allSkills)];
    
    // Check if template wants simple array or technical/soft format
    if (templateId === 'modern2' || templateId === 'professional2') {
      return allSkills.slice(0, 20); // Return simple array
    }
    
    // Categorize into technical and soft skills
    const technicalKeywords = [
      'javascript', 'python', 'react', 'node', 'nodejs', 'java', 'sql', 'html', 'css', 
      'aws', 'docker', 'git', 'mongodb', 'postgresql', 'angular', 'vue', 'typescript', 
      'php', 'ruby', 'c++', 'c#', '.net', 'bootstrap', 'tailwind', 'redux', 'express', 
      'mysql', 'oracle', 'linux', 'ubuntu', 'windows', 'mac', 'api', 'rest', 'graphql', 
      'json', 'xml', 'ajax', 'jquery', 'webpack', 'babel', 'eslint', 'jest', 'cypress', 
      'selenium', 'kubernetes', 'jenkins', 'ci/cd', 'agile', 'scrum', 'jira', 'confluence', 
      'slack', 'microsoft office', 'excel', 'powerpoint', 'word', 'photoshop', 'illustrator', 
      'figma', 'sketch', 'html5', 'css3', 'sass', 'less', 'npm', 'yarn', 'github', 'gitlab',
      'firebase', 'supabase', 'next.js', 'nextjs', 'react native', 'flutter', 'swift', 'kotlin',
      'blockchain', 'machine learning', 'ai', 'data science', 'devops', 'terraform', 'azure', 'gcp'
    ];
    
    const technical = allSkills.filter((skill: string) => 
      technicalKeywords.some((keyword: string) => skill.toLowerCase().includes(keyword.toLowerCase()))
    );
    
    const soft = allSkills.filter((skill: string) => 
      !technicalKeywords.some((keyword: string) => skill.toLowerCase().includes(keyword.toLowerCase()))
    );
    
    return {
      technical: technical.slice(0, 15),
      soft: soft.slice(0, 10)
    };
  };

  const loadTemplate = () => {
    // Implement all templates with their unique designs
    if (selectedTemplate === 'creative1') {
      // Use the imported Creative1 template
      setTemplateComponent(() => (props: any) => <Creative1 data={props.data} />);
    } else if (selectedTemplate === 'creative2') {
      // Use the imported Creative2 template
      setTemplateComponent(() => (props: any) => <Creative2 data={props.data} />);
    } else if (selectedTemplate === 'modern1') {
      // Use the imported Modern1 template
      setTemplateComponent(() => (props: any) => <Modern1 data={props.data} />);
    } else if (selectedTemplate === 'modern2') {
      // Use the imported Modern2 template
      setTemplateComponent(() => (props: any) => <Modern2 data={props.data} />);
    } else if (selectedTemplate === 'professional1') {
      // Use the imported Professional1 template
      setTemplateComponent(() => (props: any) => <Professional1 data={props.data} />);
    } else if (selectedTemplate === 'professional2') {
      // Use the imported Professional2 template
      setTemplateComponent(() => (props: any) => <Professional2 data={props.data} />);
    } else {
      throw new Error(`Template ${selectedTemplate} not implemented yet`);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-red-50 border border-red-200 rounded-lg p-4">
        <div className="flex">
          <div className="flex-shrink-0">
            <svg className="h-5 w-5 text-red-400" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
            </svg>
          </div>
          <div className="ml-3">
            <h3 className="text-sm font-medium text-red-800">Parsing Error</h3>
            <div className="mt-2 text-sm text-red-700">
              <p>{error}</p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!TemplateComponent) {
    return (
      <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
        <div className="flex">
          <div className="flex-shrink-0">
            <svg className="h-5 w-5 text-yellow-400" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
            </svg>
          </div>
          <div className="ml-3">
            <h3 className="text-sm font-medium text-yellow-800">Template Not Found</h3>
            <div className="mt-2 text-sm text-yellow-700">
              <p>Template "{selectedTemplate}" is not available.</p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return <TemplateComponent data={templateData} />;
};

export default TSXTemplateLoader;
