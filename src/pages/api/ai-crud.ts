import { NextApiRequest, NextApiResponse } from 'next';
import { GoogleGenerativeAI } from '@google/generative-ai';

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || '');

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const { command, currentData, templateType } = req.body;

    if (!command || typeof command !== 'string') {
      return res.status(400).json({ error: 'Command is required' });
    }

    if (!currentData || typeof currentData !== 'object') {
      return res.status(400).json({ error: 'Current data is required' });
    }

    const model = genAI.getGenerativeModel({ model: 'gemini-2.5-flash-lite' });

    const prompt = `
You are an expert resume editor. The user wants to modify their resume with the following command:

Command: "${command}"

Current Template Type: ${templateType}

Current Resume Data:
${JSON.stringify(currentData, null, 2)}

IMPORTANT: You MUST execute the command and modify the data. Do not just explain what you would do.

For ADD commands:
- If adding "languages": Add languages array with language and proficiency
- If adding "skills": Add skills based on template format
- If adding "education": Add education object with degree, institution
- If adding "work experience": Add work experience object
- If adding "references": Add references array

For REMOVE commands:
- Set the section to empty array or delete the property
- For skills: set to empty array or { technical: [], soft: [] }
- For summary: set to empty string

For UPDATE commands:
- Modify the existing content as requested
- Maintain the same data structure

EXECUTE THE COMMAND NOW and return ONLY this JSON format:
{
  "updatedData": {the_modified_resume_data},
  "message": "Brief description of what was changed"
}

DO NOT include explanations outside the JSON. Return ONLY valid JSON.
`;

    const result = await model.generateContent(prompt);
    const response = await result.response;
    const text = response.text();
    
    // Extract JSON from response
    const jsonMatch = text.match(/\{[\s\S]*\}/);
    if (!jsonMatch) {
      throw new Error('No JSON found in Gemini response');
    }
    
    let responseData;
    try {
      responseData = JSON.parse(jsonMatch[0]);
    } catch (parseError) {
      throw new Error('Invalid JSON in Gemini response');
    }
    
    // Validate the response
    if (!responseData.updatedData) {
      throw new Error('No updatedData in AI response');
    }
    
    // Fallback: If AI didn't modify the data, try to execute command manually
    if (JSON.stringify(responseData.updatedData) === JSON.stringify(currentData)) {
      console.log('AI did not modify data, attempting manual execution...');
      responseData.updatedData = executeCommandManually(command, currentData, templateType);
      responseData.message = responseData.message || 'Command executed manually';
    }
    
    res.status(200).json(responseData);
    
  } catch (error) {
    console.error('AI CRUD Error:', error);
    res.status(500).json({ 
      error: 'Failed to execute AI command',
      details: error instanceof Error ? error.message : 'Unknown error'
    });
  }
}

function executeCommandManually(command: string, currentData: any, templateType: string): any {
  const lowerCommand = command.toLowerCase();
  const newData = { ...currentData };
  
  // ADD commands
  if (lowerCommand.includes('add') && lowerCommand.includes('language')) {
    newData.languages = [{
      language: 'English',
      proficiency: 'Fluent'
    }];
    return newData;
  }
  
  if (lowerCommand.includes('add') && lowerCommand.includes('skill')) {
    const simpleArrayTemplates = ['modern2', 'professional2'];
    if (simpleArrayTemplates.includes(templateType)) {
      newData.skills = ['JavaScript', 'React', 'Node.js'];
    } else {
      newData.skills = {
        technical: ['JavaScript', 'React', 'Node.js'],
        soft: ['Communication', 'Teamwork']
      };
    }
    return newData;
  }
  
  if (lowerCommand.includes('add') && lowerCommand.includes('education')) {
    newData.education = [{
      degree: 'Bachelor of Science',
      institution: 'University Name',
      graduationDate: '2020',
      gpa: ''
    }];
    return newData;
  }
  
  if (lowerCommand.includes('add') && lowerCommand.includes('work experience')) {
    newData.workExperience = [{
      jobTitle: 'Software Developer',
      company: 'Tech Company',
      startDate: '2020',
      endDate: 'Present',
      current: true,
      description: ['Developed web applications', 'Collaborated with team']
    }];
    return newData;
  }
  
  if (lowerCommand.includes('add') && lowerCommand.includes('reference')) {
    newData.references = [{
      name: 'John Doe',
      title: 'Manager',
      company: 'Tech Company',
      phone: '123-456-7890'
    }];
    return newData;
  }
  
  // REMOVE commands
  if (lowerCommand.includes('remove') && lowerCommand.includes('skill')) {
    const simpleArrayTemplates = ['modern2', 'professional2'];
    if (simpleArrayTemplates.includes(templateType)) {
      newData.skills = [];
    } else {
      newData.skills = { technical: [], soft: [] };
    }
    return newData;
  }
  
  if (lowerCommand.includes('remove') && lowerCommand.includes('education')) {
    newData.education = [];
    return newData;
  }
  
  if (lowerCommand.includes('remove') && lowerCommand.includes('language')) {
    delete newData.languages;
    return newData;
  }
  
  if (lowerCommand.includes('remove') && lowerCommand.includes('reference')) {
    delete newData.references;
    return newData;
  }
  
  if (lowerCommand.includes('remove') && lowerCommand.includes('summary')) {
    newData.summary = '';
    return newData;
  }
  
  return currentData;
}
