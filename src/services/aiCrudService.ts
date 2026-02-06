interface AICommand {
  action: 'add' | 'remove' | 'update' | 'reorder';
  section: string;
  content?: string;
  targetPosition?: number;
}

interface AIResponse {
  success: boolean;
  message: string;
  updatedData?: any;
  error?: string;
}

export const executeAICommand = async (
  command: string,
  currentData: any,
  templateType: string
): Promise<AIResponse> => {
  try {
    const response = await fetch('/api/ai-crud', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        command,
        currentData,
        templateType
      }),
    });

    if (!response.ok) {
      const errorData = await response.json();
      return {
        success: false,
        message: errorData.error || 'Failed to execute AI command',
        error: errorData.error
      };
    }

    const data = await response.json();
    return {
      success: true,
      message: data.message,
      updatedData: data.updatedData
    };
    
  } catch (error) {
    return {
      success: false,
      message: 'Network error occurred',
      error: error instanceof Error ? error.message : 'Unknown error'
    };
  }
};

// Helper functions for common operations
export const removeSection = (data: any, section: string): any => {
  const newData = { ...data };
  
  switch (section.toLowerCase()) {
    case 'skills':
      newData.skills = Array.isArray(data.skills) ? [] : { technical: [], soft: [] };
      break;
    case 'education':
      newData.education = [];
      break;
    case 'work experience':
    case 'experience':
      newData.workExperience = [];
      break;
    case 'languages':
      delete newData.languages;
      break;
    case 'projects':
      // Remove projects from summary if they exist
      if (newData.summary && newData.summary.includes('Projects:')) {
        newData.summary = newData.summary.split('\n\nProjects:')[0];
      }
      break;
    case 'references':
      delete newData.references;
      break;
    case 'summary':
      newData.summary = '';
      break;
    default:
      break;
  }
  
  return newData;
};

export const addSection = (data: any, section: string, content?: string, templateType?: string): any => {
  const newData = { ...data };
  
  switch (section.toLowerCase()) {
    case 'skills':
      const simpleArrayTemplates = ['modern2', 'professional2'];
      if (simpleArrayTemplates.includes(templateType || '')) {
        newData.skills = content ? content.split(',').map(s => s.trim()) : ['New Skill'];
      } else {
        newData.skills = {
          technical: content ? content.split(',').slice(0, 3).map(s => s.trim()) : ['New Technical Skill'],
          soft: content ? content.split(',').slice(3).map(s => s.trim()) : ['New Soft Skill']
        };
      }
      break;
    case 'education':
      newData.education = [{
        degree: content || 'New Degree',
        institution: content ? content.split(',')[0] || 'New Institution' : 'New Institution',
        graduationDate: '2024',
        gpa: ''
      }];
      break;
    case 'work experience':
    case 'experience':
      newData.workExperience = [{
        jobTitle: content ? content.split(',')[0] || 'New Job Title' : 'New Job Title',
        company: content ? content.split(',')[1] || 'New Company' : 'New Company',
        startDate: '2023',
        endDate: 'Present',
        current: true,
        description: content ? [content] : ['New job description']
      }];
      break;
    case 'languages':
      newData.languages = [{
        language: content || 'English',
        proficiency: 'Fluent'
      }];
      break;
    case 'projects':
      const projectText = content || 'New Project: Project description';
      if (newData.summary) {
        newData.summary += '\n\nProjects:\n' + projectText;
      } else {
        newData.summary = 'Projects:\n' + projectText;
      }
      break;
    case 'references':
      const referenceContent = content || 'Reference Name, Reference Title, Reference Company';
      const parts = referenceContent.split(',');
      newData.references = [{
        name: parts[0]?.trim() || 'Reference Name',
        title: parts[1]?.trim() || 'Reference Title',
        company: parts[2]?.trim() || 'Reference Company',
        phone: '123-456-7890'
      }];
      break;
    case 'summary':
      newData.summary = content || 'New professional summary';
      break;
    default:
      break;
  }
  
  return newData;
};

export const updateSection = (data: any, section: string, content: string, templateType?: string): any => {
  const newData = { ...data };
  
  switch (section.toLowerCase()) {
    case 'summary':
      newData.summary = content;
      break;
    case 'skills':
      const simpleArrayTemplates = ['modern2', 'professional2'];
      if (simpleArrayTemplates.includes(templateType || '')) {
        newData.skills = content.split(',').map(s => s.trim()).filter(s => s);
      } else {
        const skills = content.split(',').map(s => s.trim()).filter(s => s);
        const technicalKeywords = ['javascript', 'python', 'react', 'node', 'java', 'sql', 'html', 'css', 'aws', 'docker', 'git'];
        const technical = skills.filter(skill => 
          technicalKeywords.some(keyword => skill.toLowerCase().includes(keyword))
        );
        const soft = skills.filter(skill => 
          !technicalKeywords.some(keyword => skill.toLowerCase().includes(keyword))
        );
        newData.skills = {
          technical: technical.length > 0 ? technical : skills.slice(0, Math.ceil(skills.length / 2)),
          soft: soft.length > 0 ? soft : skills.slice(Math.ceil(skills.length / 2))
        };
      }
      break;
    case 'personal info':
    case 'personal':
      const lines = content.split('\n');
      lines.forEach(line => {
        if (line.includes('@')) newData.personalInfo.email = line.trim();
        else if (/[\d\-\(\)\s]+/.test(line) && line.length > 10) newData.personalInfo.phone = line.trim();
        else if (line.includes('http')) newData.personalInfo.website = line.trim();
        else if (line.split(' ').length >= 2 && line.split(' ').length <= 4) newData.personalInfo.fullName = line.trim();
        else if (line.length > 5) newData.personalInfo.jobTitle = line.trim();
      });
      break;
    default:
      break;
  }
  
  return newData;
};

export const reorderSections = (data: any, order: string[]): any => {
  // This would require template-specific implementation
  // For now, return data as-is
  return data;
};
