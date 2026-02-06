import { useState, useEffect } from 'react';
import { useResume } from '../context/ResumeContext';

interface TemplateData {
  name: string;
  email: string;
  phone: string;
  title: string;
  summary: string;
  jobTitle1: string;
  company1: string;
  experience: string;
  education: string;
  skills: string;
}

const useDynamicTemplate = ({ selectedTemplate }: { selectedTemplate: string }) => {
  const { resumeText } = useResume();
  const [templateData, setTemplateData] = useState<TemplateData>({
    name: '',
    email: '',
    phone: '',
    title: '',
    summary: '',
    jobTitle1: '',
    company1: '',
    experience: '',
    education: '',
    skills: ''
  });
  const [templateHtml, setTemplateHtml] = useState('');

  // Parse resume text and populate template data
  useEffect(() => {
    console.log('useEffect triggered - resumeText:', resumeText);
    if (resumeText && resumeText.trim()) {
      parseResumeToTemplate(resumeText);
    }
  }, [resumeText]);

  // Load template HTML
  useEffect(() => {
    loadTemplate();
  }, [selectedTemplate]);

  const parseResumeToTemplate = (text: string) => {
    const lines = text.split('\n').filter(line => line.trim());
    const parsed: Partial<TemplateData> = {};

    console.log('Parsing resume text:', text);

    // Reset parsed data
    (Object.keys(parsed) as Array<keyof TemplateData>).forEach(key => delete parsed[key]);

    // Universal Resume Parser - Works with ANY structure
    const resumeText = text.toLowerCase();
    
    // 1. Extract Name (most reliable patterns)
    const namePatterns = [
      // First line that looks like a name
      lines.find(line => 
        !line.includes('@') && 
        !/(\+?\d{1,3}[-.\s]?)?\(?\d{3}\)?[-.\s]?\d{3}[-.\s]?\d{4}/.test(line) &&
        !line.includes('http') &&
        line.trim().length > 2 &&
        line.trim().length < 50 &&
        line.split(' ').length >= 2 &&
        line.split(' ').length <= 4 &&
        /^[a-zA-Z\s\.]+$/.test(line.trim())
      ),
      // Look for name patterns in first few lines
      lines.slice(0, 5).find(line => {
        const words = line.trim().split(' ');
        return words.length >= 2 && words.length <= 4 && 
               words.every(word => /^[A-Z][a-z\.]+$/.test(word)) &&
               !line.includes('@') && !line.includes('http');
      })
    ].filter(Boolean)[0];
    
    if (namePatterns) {
      parsed.name = namePatterns.trim();
    }

    // 2. Extract Email (universal pattern)
    const emailMatch = text.match(/\b[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Z|a-z]{2,}\b/);
    if (emailMatch) {
      parsed.email = emailMatch[0];
    }

    // 3. Extract Phone (universal patterns)
    const phonePatterns = [
      /\+?\d{1,3}[-.\s]?\(?\d{3}\)?[-.\s]?\d{3}[-.\s]?\d{4}/g,
      /\+?\d{1,3}[-.\s]?\d{3}[-.\s]?\d{3}[-.\s]?\d{4}/g,
      /\d{3}[-.\s]?\d{3}[-.\s]?\d{4}/g
    ];
    
    for (const pattern of phonePatterns) {
      const match = text.match(pattern);
      if (match && match[0]) {
        parsed.phone = match[0];
        break;
      }
    }

    // 4. Extract Title/Professional Summary (flexible patterns)
    const titlePatterns = [
      // Look for professional titles after name
      lines.slice(1, 6).find(line => 
        !isSectionHeader(line) &&
        !line.includes('@') &&
        !/(\+?\d{1,3}[-.\s]?)?\(?\d{3}\)?[-.\s]?\d{3}[-.\s]?\d{4}/.test(line) &&
        !line.includes('http') &&
        line.trim().length > 10 &&
        line.trim().length < 200 &&
        (line.toLowerCase().includes('developer') || 
         line.toLowerCase().includes('engineer') || 
         line.toLowerCase().includes('manager') ||
         line.toLowerCase().includes('specialist') ||
         line.toLowerCase().includes('analyst') ||
         line.toLowerCase().includes('consultant') ||
         line.toLowerCase().includes('designer') ||
         line.toLowerCase().includes('architect'))
      ),
      // Any substantial line after contact info that's not a section
      lines.slice(1, 8).find(line => 
        !isSectionHeader(line) &&
        !line.includes('@') &&
        !/(\+?\d{1,3}[-.\s]?)?\(?\d{3}\)?[-.\s]?\d{3}[-.\s]?\d{4}/.test(line) &&
        !line.includes('http') &&
        line.trim().length > 20 &&
        line.trim().length < 150
      )
    ].filter(Boolean)[0];
    
    if (titlePatterns) {
      parsed.title = titlePatterns.trim();
    }

    // 5. Universal Section Detection (works with any section header)
    const sections = {
      summary: findUniversalSection(lines, ['summary', 'objective', 'profile', 'about', 'professional', 'overview']),
      experience: findUniversalSection(lines, ['experience', 'work', 'employment', 'career', 'job history', 'professional experience']),
      education: findUniversalSection(lines, ['education', 'academic', 'university', 'college', 'degree', 'qualification', 'school']),
      skills: findUniversalSection(lines, ['skills', 'technical', 'technologies', 'competencies', 'expertise', 'tools', 'proficiencies'])
    };

    // 6. Extract content from each section
    if (sections.summary) {
      parsed.summary = sections.summary.content;
    }

    if (sections.experience) {
      parsed.experience = sections.experience.content;
      // Extract first job title and company
      const firstJob = extractJobTitleAndCompany(sections.experience.content);
      if (firstJob.title) parsed.jobTitle1 = firstJob.title;
      if (firstJob.company) parsed.company1 = firstJob.company;
    }

    if (sections.education) {
      parsed.education = sections.education.content;
    }

    if (sections.skills) {
      parsed.skills = sections.skills.content;
    }

    // 7. Smart Fallbacks (if sections weren't found)
    if (!parsed.summary) {
      // Look for summary-like content anywhere in the document
      const summaryCandidates = lines.filter(line => 
        !isSectionHeader(line) &&
        !line.includes('@') &&
        !/(\+?\d{1,3}[-.\s]?)?\(?\d{3}\)?[-.\s]?\d{3}[-.\s]?\d{4}/.test(line) &&
        !line.includes('http') &&
        line.trim().length > 30 &&
        line.trim().length < 300 &&
        (line.toLowerCase().includes('experience') || 
         line.toLowerCase().includes('skilled') ||
         line.toLowerCase().includes('proficient') ||
         line.toLowerCase().includes('expertise') ||
         line.split(' ').length > 10)
      );
      
      if (summaryCandidates.length > 0) {
        parsed.summary = summaryCandidates[0].trim();
      }
    }

    // 8. Set intelligent defaults for missing critical fields
    if (!parsed.name && lines.length > 0) {
      parsed.name = lines[0].trim().substring(0, 50);
    }
    if (!parsed.email) {
      parsed.email = 'email@example.com';
    }
    if (!parsed.phone) {
      parsed.phone = '+1 (555) 123-4567';
    }
    if (!parsed.title) {
      parsed.title = 'Professional';
    }

    console.log('Universal parsed data:', parsed);
    setTemplateData(prev => ({ ...prev, ...parsed }));
  };

  // Universal section finder - works with any resume format
  const findUniversalSection = (lines: string[], keywords: string[]) => {
    let startIndex = -1;
    let endIndex = lines.length;
    
    // Find section start
    for (let i = 0; i < lines.length; i++) {
      const line = lines[i].toLowerCase();
      if (keywords.some(keyword => line.includes(keyword))) {
        startIndex = i;
        break;
      }
    }
    
    if (startIndex === -1) return null;
    
    // Find section end (next section header)
    const allSectionKeywords = [
      'summary', 'objective', 'profile', 'about', 'professional', 'overview',
      'experience', 'work', 'employment', 'career', 'job history',
      'education', 'academic', 'university', 'college', 'degree', 'qualification',
      'skills', 'technical', 'technologies', 'competencies', 'expertise', 'tools',
      'projects', 'portfolio', 'achievements', 'awards', 'certifications',
      'languages', 'interests', 'activities', 'references'
    ];
    
    for (let i = startIndex + 1; i < lines.length; i++) {
      const line = lines[i].toLowerCase();
      if (allSectionKeywords.some(keyword => line.includes(keyword))) {
        endIndex = i;
        break;
      }
    }
    
    const content = lines.slice(startIndex + 1, endIndex)
      .filter(line => line.trim())
      .join('\n');
    
    return { startIndex, endIndex, content };
  };

  // Extract job title and company from experience text
  const extractJobTitleAndCompany = (experienceText: string) => {
    const lines = experienceText.split('\n').filter(line => line.trim());
    
    for (const line of lines) {
      // Look for patterns like "Title - Company" or "Title at Company"
      const patterns = [
        /(.+?)[\s–-]+(.+?)\s*[\d(]/, // Title - Company (date follows)
        /(.+?)[\s–-]+(.+)/, // Title - Company
        /(.+?)\s+at\s+(.+?)\s*[\d(]/, // Title at Company (date follows)
        /(.+?)\s+at\s+(.+)/, // Title at Company
      ];
      
      for (const pattern of patterns) {
        const match = line.match(pattern);
        if (match) {
          return {
            title: match[1].trim(),
            company: match[2].trim()
          };
        }
      }
    }
    
    return { title: '', company: '' };
  };

  // Helper functions
  const isSectionHeader = (line: string): boolean => {
    const lowerLine = line.toLowerCase();
    return lowerLine.includes('summary') || 
           lowerLine.includes('objective') || 
           lowerLine.includes('profile') ||
           lowerLine.includes('experience') || 
           lowerLine.includes('work') || 
           lowerLine.includes('employment') ||
           lowerLine.includes('education') || 
           lowerLine.includes('academic') || 
           lowerLine.includes('university') || 
           lowerLine.includes('college') ||
           lowerLine.includes('skills') || 
           lowerLine.includes('technical') || 
           lowerLine.includes('technologies') || 
           lowerLine.includes('competencies');
  };

  const findSectionStart = (lines: string[], keywords: string[]): number => {
    for (let i = 0; i < lines.length; i++) {
      const lowerLine = lines[i].toLowerCase();
      for (const keyword of keywords) {
        if (lowerLine.includes(keyword)) {
          return i;
        }
      }
    }
    return -1;
  };

  const findSectionEnd = (lines: string[], startIdx: number, stopKeywords: string[]): number => {
    for (let i = startIdx + 1; i < lines.length; i++) {
      const lowerLine = lines[i].toLowerCase();
      for (const keyword of stopKeywords) {
        if (lowerLine.includes(keyword)) {
          return i;
        }
      }
    }
    return lines.length;
  };

  const loadTemplate = async () => {
    try {
      const response = await fetch(`/templates/${selectedTemplate}.html`);
      const html = await response.text();
      setTemplateHtml(html);
    } catch (error) {
      console.error('Error loading template:', error);
    }
  };

  const updateTemplateField = (field: keyof TemplateData, value: string) => {
    setTemplateData(prev => ({ ...prev, [field]: value }));
  };

  const renderTemplate = () => {
    if (!templateHtml) return '<div>Loading template...</div>';

    let renderedHtml = templateHtml;
    
    // Replace all template variables with actual data
    Object.entries(templateData).forEach(([key, value]) => {
      const regex = new RegExp(`{{${key}}}`, 'g');
      renderedHtml = renderedHtml.replace(regex, value || `[${key.toUpperCase()}]`);
    });

    // Also replace any remaining placeholders with meaningful defaults
    renderedHtml = renderedHtml.replace(/{{\w+}}/g, (match) => {
      const fieldName = match.replace(/[{}]/g, '').toUpperCase();
      return `[${fieldName}]`;
    });

    console.log('Rendered template HTML:', renderedHtml);
    return renderedHtml;
  };

  // Function for AI to update specific fields
  const updateFieldFromAI = (field: string, content: string) => {
    updateTemplateField(field as keyof TemplateData, content);
  };

  return {
    templateData,
    updateTemplateField,
    updateFieldFromAI,
    parseResumeToTemplate,
    renderTemplate,
    templateHtml
  };
};

export default useDynamicTemplate;
