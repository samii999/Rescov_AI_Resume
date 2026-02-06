import React from 'react';

interface TemplatePreviewProps {
  templateId: string;
  className?: string;
}

const TemplatePreview: React.FC<TemplatePreviewProps> = ({ templateId, className = "" }) => {
  // Enhanced sample resume data for full structure display
  const fullResumeStructure = {
    personalInfo: {
      fullName: 'ALEXANDER JOHNSON',
      jobTitle: 'Senior Full Stack Developer',
      email: 'alex.johnson@email.com',
      phone: '+1 (555) 987-6543',
      location: 'San Francisco, CA',
      linkedin: 'linkedin.com/in/alexjohnson',
      portfolio: 'alexjohnson.dev'
    },
    summary: 'Results-driven Senior Full Stack Developer with 7+ years of experience building scalable web applications. Expertise in React, Node.js, and cloud architectures. Led teams to deliver 20+ enterprise solutions.',
    workExperience: [
      {
        jobTitle: 'Senior Full Stack Developer',
        company: 'Tech Innovations Inc.',
        location: 'San Francisco, CA',
        startDate: '2021',
        endDate: 'Present',
        current: true,
        description: [
          '• Led development of microservices architecture serving 1M+ users',
          '• Improved application performance by 45% through optimization',
          '• Mentored team of 5 junior developers',
          '• Implemented CI/CD pipelines reducing deployment time by 60%'
        ]
      },
      {
        jobTitle: 'Full Stack Developer',
        company: 'Digital Solutions Ltd',
        location: 'Austin, TX',
        startDate: '2019',
        endDate: '2021',
        current: false,
        description: [
          '• Developed 15+ responsive web applications using React and Node.js',
          '• Integrated third-party APIs and payment gateways',
          '• Collaborated with UX team to improve user experience'
        ]
      }
    ],
    education: [
      {
        degree: 'Bachelor of Science in Computer Science',
        institution: 'Stanford University',
        location: 'Stanford, CA',
        graduationDate: '2018',
        gpa: '3.8/4.0'
      }
    ],
    skills: {
      technical: ['JavaScript', 'TypeScript', 'React', 'Node.js', 'Python', 'AWS', 'Docker', 'MongoDB', 'PostgreSQL', 'GraphQL'],
      soft: ['Team Leadership', 'Project Management', 'Agile/Scrum', 'Communication', 'Problem Solving']
    },
    certifications: [
      'AWS Certified Solutions Architect',
      'Google Cloud Professional Developer'
    ],
    languages: ['English (Native)', 'Spanish (Fluent)']
  };

  // Different template styles for the preview cards
  const renderTemplatePreview = () => {
    switch (templateId) {
      case 'creative1':
        return (
          <div className="bg-white rounded-lg p-2 h-full border border-gray-200 overflow-y-auto">
            {/* Full Creative Template Structure */}
            <div className="text-[0.5rem] leading-tight">
              {/* Header Section */}
              <div className="relative h-8 bg-gradient-to-r from-[#0f172a] to-[#1e293b] rounded mb-1 overflow-hidden">
                <div className="absolute top-0 right-0 h-full overflow-hidden">
                  <div className="absolute -right-1 top-0 w-4 h-full bg-[#7a5c3a] skew-x-[-30deg]"></div>
                  <div className="absolute -right-2 top-0 w-3 h-full bg-[#64748b] skew-x-[-30deg]"></div>
                </div>
                <div className="absolute left-1 top-1 w-3 h-4 bg-gray-400 border border-white"></div>
                <div className="absolute left-1 top-0.5 text-white font-black text-[0.4rem]">
                  {fullResumeStructure.personalInfo.fullName}
                </div>
              </div>
              
              {/* Contact Info */}
              <div className="mb-1">
                <div className="text-[0.45rem] text-gray-700 font-light tracking-wider">
                  {fullResumeStructure.personalInfo.jobTitle}
                </div>
                <div className="w-4 h-0.5 bg-[#7a5c3a] mb-1"></div>
                
                <div className="space-y-0.5">
                  <div className="flex items-center space-x-0.5">
                    <span className="text-gray-600 text-[0.35rem]">📧</span>
                    <span className="text-gray-700 text-[0.4rem] truncate">{fullResumeStructure.personalInfo.email}</span>
                  </div>
                  <div className="flex items-center space-x-0.5">
                    <span className="text-gray-600 text-[0.35rem]">📱</span>
                    <span className="text-gray-700 text-[0.4rem]">{fullResumeStructure.personalInfo.phone}</span>
                  </div>
                  <div className="flex items-center space-x-0.5">
                    <span className="text-gray-600 text-[0.35rem]">📍</span>
                    <span className="text-gray-700 text-[0.4rem] truncate">{fullResumeStructure.personalInfo.location}</span>
                  </div>
                </div>
              </div>
              
              {/* Summary */}
              <div className="mb-1">
                <div className="text-gray-800 text-[0.45rem] font-bold">PROFILE:</div>
                <div className="text-gray-600 text-[0.35rem] line-clamp-2">{fullResumeStructure.summary}</div>
              </div>
              
              {/* Experience */}
              <div className="mb-1">
                <div className="text-gray-800 text-[0.45rem] font-bold">EXPERIENCE:</div>
                {fullResumeStructure.workExperience.map((exp, i) => (
                  <div key={i} className="mb-0.5">
                    <div className="text-gray-700 text-[0.4rem] font-semibold">{exp.jobTitle}</div>
                    <div className="text-gray-600 text-[0.35rem]">{exp.company} • {exp.startDate}-{exp.endDate}</div>
                    <div className="text-gray-500 text-[0.3rem] space-y-0.1">
                      {exp.description.slice(0, 2).map((desc, j) => (
                        <div key={j} className="truncate">{desc}</div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
              
              {/* Education */}
              <div className="mb-1">
                <div className="text-gray-800 text-[0.45rem] font-bold">EDUCATION:</div>
                <div className="text-gray-700 text-[0.4rem] font-semibold">{fullResumeStructure.education[0].degree}</div>
                <div className="text-gray-600 text-[0.35rem]">{fullResumeStructure.education[0].institution} • {fullResumeStructure.education[0].graduationDate}</div>
              </div>
              
              {/* Skills */}
              <div>
                <div className="text-gray-800 text-[0.45rem] font-bold">SKILLS:</div>
                <div className="flex flex-wrap gap-0.5 mt-0.5">
                  {fullResumeStructure.skills.technical.slice(0, 6).map((skill, i) => (
                    <span key={i} className="text-[0.3rem] bg-gray-100 text-gray-800 px-0.5 py-0.2 rounded">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        );
      
      case 'creative2':
        return (
          <div className="bg-white rounded-lg p-2 h-full border border-gray-200 overflow-y-auto">
            {/* Full Creative2 Template Structure - Split Layout */}
            <div className="flex h-full">
              {/* Left sidebar (35%) - Peach background */}
              <div className="w-[35%] bg-[#f5e9e2] p-1 rounded-l">
                {/* Profile image placeholder */}
                <div className="w-4 h-4 bg-gray-300 rounded-full mx-auto mb-1 border border-white"></div>
                
                {/* Name */}
                <div className="text-center mb-1">
                  <div className="text-[0.4rem] font-bold text-gray-800 truncate">{fullResumeStructure.personalInfo.fullName}</div>
                  <div className="text-[0.3rem] text-gray-600 truncate">{fullResumeStructure.personalInfo.jobTitle}</div>
                </div>
                
                {/* Contact section */}
                <div className="text-[0.3rem] space-y-0.5">
                  <div className="font-bold text-gray-700">CONTACT</div>
                  <div className="text-gray-600 truncate">📧 {fullResumeStructure.personalInfo.email}</div>
                  <div className="text-gray-600 truncate">📱 {fullResumeStructure.personalInfo.phone}</div>
                  <div className="text-gray-600 truncate">� {fullResumeStructure.personalInfo.location}</div>
                </div>
                
                {/* Skills section */}
                <div className="mt-1">
                  <div className="font-bold text-gray-700 text-[0.3rem]">SKILLS</div>
                  <div className="text-gray-600 text-[0.25rem] space-y-0.2">
                    {fullResumeStructure.skills.technical.slice(0, 5).map((skill: string, i: number) => (
                      <div key={i} className="truncate">• {skill}</div>
                    ))}
                  </div>
                </div>
              </div>
              
              {/* Right column (65%) */}
              <div className="w-[65%]">
                {/* Header block - Charcoal */}
                <div className="bg-[#4a505b] text-white p-1 rounded-tr">
                  <div className="text-[0.4rem] font-bold truncate">{fullResumeStructure.personalInfo.fullName}</div>
                  <div className="text-[0.3rem] text-gray-300 truncate">{fullResumeStructure.personalInfo.jobTitle}</div>
                </div>
                
                {/* Content area */}
                <div className="p-1">
                  {/* Summary */}
                  <div className="mb-1">
                    <div className="bg-[#f5e9e2] p-0.5 rounded mb-0.5">
                      <div className="text-[0.3rem] font-bold text-gray-700">PROFILE</div>
                    </div>
                    <div className="text-gray-600 text-[0.25rem] line-clamp-2">{fullResumeStructure.summary}</div>
                  </div>
                  
                  {/* Experience */}
                  <div className="mb-1">
                    <div className="bg-[#f5e9e2] p-0.5 rounded mb-0.5">
                      <div className="text-[0.3rem] font-bold text-gray-700">EXPERIENCE</div>
                    </div>
                    {fullResumeStructure.workExperience.map((exp, i) => (
                      <div key={i} className="mb-0.5">
                        <div className="text-[0.3rem] font-semibold truncate">{exp.jobTitle}</div>
                        <div className="text-[0.25rem] text-gray-600 truncate">{exp.company} • {exp.startDate}-{exp.endDate}</div>
                        <div className="text-gray-500 text-[0.2rem] space-y-0.1">
                          {exp.description.slice(0, 2).map((desc, j) => (
                            <div key={j} className="truncate">{desc}</div>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                  
                  {/* Education */}
                  <div>
                    <div className="bg-[#f5e9e2] p-0.5 rounded mb-0.5">
                      <div className="text-[0.3rem] font-bold text-gray-700">EDUCATION</div>
                    </div>
                    <div className="text-[0.3rem] font-semibold truncate">{fullResumeStructure.education[0].degree}</div>
                    <div className="text-[0.25rem] text-gray-600 truncate">{fullResumeStructure.education[0].institution} • {fullResumeStructure.education[0].graduationDate}</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );
      
      case 'modern1':
        return (
          <div className="bg-white rounded-lg p-2 h-full border border-gray-200 overflow-y-auto">
            {/* Full Modern1 Template Structure - Split Layout */}
            <div className="flex h-full">
              {/* Left sidebar (35%) */}
              <div className="w-[35%] p-1 border-r border-gray-200">
                {/* Contact section */}
                <div className="text-[0.3rem] space-y-0.5">
                  <div className="font-bold text-black">CONTACT</div>
                  <div className="text-gray-600 truncate">📞 {fullResumeStructure.personalInfo.phone}</div>
                  <div className="text-gray-600 truncate">✉️ {fullResumeStructure.personalInfo.email}</div>
                  <div className="text-gray-600 truncate">📍 {fullResumeStructure.personalInfo.location}</div>
                </div>
                
                {/* Skills section */}
                <div className="mt-1">
                  <div className="font-bold text-black text-[0.3rem]">SKILLS</div>
                  <div className="text-gray-600 text-[0.25rem] space-y-0.2">
                    {fullResumeStructure.skills.technical.slice(0, 6).map((skill: string, i: number) => (
                      <div key={i} className="truncate">• {skill}</div>
                    ))}
                  </div>
                </div>
              </div>
              
              {/* Right column (65%) */}
              <div className="w-[65%]">
                {/* Header with geometric bars */}
                <div className="relative h-6 bg-[#f1f5f9] rounded-tr overflow-hidden">
                  <div className="absolute top-0 right-0 h-full w-6">
                    <div className="absolute right-0 top-0 w-4 h-full bg-[#1e293b] skew-x-[-35deg] origin-right"></div>
                    <div className="absolute right-1 top-0 w-3 h-full bg-[#a38a68] skew-x-[-35deg] origin-right"></div>
                    <div className="absolute right-2 top-0 w-2 h-full bg-[#94a3b8] skew-x-[-35deg] origin-right"></div>
                  </div>
                </div>
                
                {/* Content area */}
                <div className="p-1">
                  <div className="text-[0.3rem] space-y-0.5">
                    <div className="font-black text-black truncate">{fullResumeStructure.personalInfo.fullName}</div>
                    <div className="text-gray-600 uppercase tracking-wider truncate">{fullResumeStructure.personalInfo.jobTitle}</div>
                    <div className="w-4 h-0.5 bg-[#a38a68] mb-0.5"></div>
                    
                    <div className="font-bold text-black text-[0.3rem]">PROFESSIONAL SUMMARY</div>
                    <div className="text-gray-600 text-[0.25rem] line-clamp-2">{fullResumeStructure.summary}</div>
                    
                    <div className="font-bold text-black text-[0.3rem]">WORK EXPERIENCE</div>
                    {fullResumeStructure.workExperience.map((exp, i) => (
                      <div key={i} className="mb-0.5">
                        <div className="text-gray-700 text-[0.3rem] font-semibold truncate">{exp.jobTitle}</div>
                        <div className="text-gray-600 text-[0.25rem] truncate">{exp.company} • {exp.startDate}-{exp.endDate}</div>
                        <div className="text-gray-500 text-[0.2rem] space-y-0.1">
                          {exp.description.slice(0, 2).map((desc, j) => (
                            <div key={j} className="truncate">{desc}</div>
                          ))}
                        </div>
                      </div>
                    ))}
                    
                    <div className="font-bold text-black text-[0.3rem]">EDUCATION</div>
                    <div className="text-gray-700 text-[0.3rem] font-semibold truncate">{fullResumeStructure.education[0].degree}</div>
                    <div className="text-gray-600 text-[0.25rem] truncate">{fullResumeStructure.education[0].institution} • {fullResumeStructure.education[0].graduationDate}</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );
      
      case 'modern2':
        return (
          <div className="bg-white rounded-lg p-2 h-full border border-gray-200 overflow-y-auto">
            {/* Full Modern2 Template Structure */}
            <div className="text-[0.5rem] leading-tight">
              {/* Header with geometric accents */}
              <div className="relative h-8 bg-[#e2e8f0] rounded mb-1 overflow-hidden">
                <div className="absolute top-0 right-0 h-full overflow-hidden">
                  <div className="absolute -right-1 top-0 w-4 h-full bg-[#1e293b] skew-x-[-35deg]"></div>
                  <div className="absolute -right-2 top-0 w-3 h-full bg-[#94a3b8] skew-x-[-35deg]"></div>
                  <div className="absolute -right-3 top-0 w-2 h-full bg-[#a38a68] skew-x-[-35deg]"></div>
                </div>
                <div className="absolute left-1 top-1 w-3 h-4 bg-gray-300 border border-white"></div>
                <div className="absolute left-1 top-0.5 text-gray-900 font-black text-[0.4rem]">
                  {fullResumeStructure.personalInfo.fullName}
                </div>
              </div>
              
              {/* Contact Info */}
              <div className="mb-1">
                <div className="text-[0.45rem] text-gray-700 font-light tracking-wider">
                  {fullResumeStructure.personalInfo.jobTitle}
                </div>
                <div className="w-4 h-0.5 bg-[#a38a68] mb-1"></div>
                
                <div className="space-y-0.5">
                  <div className="flex items-center space-x-0.5">
                    <span className="text-gray-600 text-[0.35rem]">📞</span>
                    <span className="text-gray-700 text-[0.4rem] truncate">{fullResumeStructure.personalInfo.phone}</span>
                  </div>
                  <div className="flex items-center space-x-0.5">
                    <span className="text-gray-600 text-[0.35rem]">✉️</span>
                    <span className="text-gray-700 text-[0.4rem] truncate">{fullResumeStructure.personalInfo.email}</span>
                  </div>
                  <div className="flex items-center space-x-0.5">
                    <span className="text-gray-600 text-[0.35rem]">📍</span>
                    <span className="text-gray-700 text-[0.4rem] truncate">{fullResumeStructure.personalInfo.location}</span>
                  </div>
                </div>
              </div>
              
              {/* Summary */}
              <div className="mb-1">
                <div className="text-gray-800 text-[0.45rem] font-bold">PROFILE:</div>
                <div className="text-gray-600 text-[0.35rem] line-clamp-2">{fullResumeStructure.summary}</div>
              </div>
              
              {/* Experience */}
              <div className="mb-1">
                <div className="text-gray-800 text-[0.45rem] font-bold">EXPERIENCE:</div>
                {fullResumeStructure.workExperience.map((exp, i) => (
                  <div key={i} className="mb-0.5">
                    <div className="text-gray-700 text-[0.4rem] font-semibold">{exp.jobTitle}</div>
                    <div className="text-gray-600 text-[0.35rem]">{exp.company} • {exp.startDate}-{exp.endDate}</div>
                    <div className="text-gray-500 text-[0.3rem] space-y-0.1">
                      {exp.description.slice(0, 2).map((desc, j) => (
                        <div key={j} className="truncate">{desc}</div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
              
              {/* Education */}
              <div className="mb-1">
                <div className="text-gray-800 text-[0.45rem] font-bold">EDUCATION:</div>
                <div className="text-gray-700 text-[0.4rem] font-semibold">{fullResumeStructure.education[0].degree}</div>
                <div className="text-gray-600 text-[0.35rem]">{fullResumeStructure.education[0].institution} • {fullResumeStructure.education[0].graduationDate}</div>
              </div>
              
              {/* Skills */}
              <div>
                <div className="text-gray-800 text-[0.45rem] font-bold">SKILLS:</div>
                <div className="flex flex-wrap gap-0.5 mt-0.5">
                  {fullResumeStructure.skills.technical.slice(0, 6).map((skill: string, i: number) => (
                    <span key={i} className="text-[0.3rem] bg-gray-100 text-gray-800 px-0.5 py-0.2 rounded">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        );
      
      case 'professional1':
        return (
          <div className="bg-white rounded-lg p-2 h-full border border-gray-200 overflow-y-auto">
            {/* Full Professional1 Template Structure */}
            <div className="text-[0.5rem] leading-tight">
              {/* Header with geometric accents */}
              <div className="relative h-8 bg-[#e2e8f0] rounded mb-1 overflow-hidden">
                <div className="absolute top-0 right-0 h-full overflow-hidden">
                  <div className="absolute -right-1 top-0 w-4 h-full bg-[#1e293b] skew-x-[-35deg]"></div>
                  <div className="absolute -right-2 top-0 w-3 h-full bg-[#94a3b8] skew-x-[-35deg]"></div>
                  <div className="absolute -right-3 top-0 w-2 h-full bg-[#a38a68] skew-x-[-35deg]"></div>
                </div>
                <div className="absolute left-1 top-1 w-3 h-4 bg-gray-300 border border-white"></div>
                <div className="absolute left-1 top-0.5 text-gray-900 font-black text-[0.4rem]">
                  {fullResumeStructure.personalInfo.fullName}
                </div>
              </div>
              
              {/* Contact Info */}
              <div className="mb-1">
                <div className="text-[0.45rem] text-gray-700 font-light tracking-wider">
                  {fullResumeStructure.personalInfo.jobTitle}
                </div>
                <div className="w-4 h-0.5 bg-[#a38a68] mb-1"></div>
                
                <div className="space-y-0.5">
                  <div className="flex items-center space-x-0.5">
                    <span className="text-gray-600 text-[0.35rem]">📞</span>
                    <span className="text-gray-700 text-[0.4rem] truncate">{fullResumeStructure.personalInfo.phone}</span>
                  </div>
                  <div className="flex items-center space-x-0.5">
                    <span className="text-gray-600 text-[0.35rem]">✉️</span>
                    <span className="text-gray-700 text-[0.4rem] truncate">{fullResumeStructure.personalInfo.email}</span>
                  </div>
                  <div className="flex items-center space-x-0.5">
                    <span className="text-gray-600 text-[0.35rem]">📍</span>
                    <span className="text-gray-700 text-[0.4rem] truncate">{fullResumeStructure.personalInfo.location}</span>
                  </div>
                </div>
              </div>
              
              {/* Summary */}
              <div className="mb-1">
                <div className="text-gray-800 text-[0.45rem] font-bold">PROFESSIONAL SUMMARY:</div>
                <div className="text-gray-600 text-[0.35rem] line-clamp-2">{fullResumeStructure.summary}</div>
              </div>
              
              {/* Experience */}
              <div className="mb-1">
                <div className="text-gray-800 text-[0.45rem] font-bold">PROFESSIONAL EXPERIENCE:</div>
                {fullResumeStructure.workExperience.map((exp, i) => (
                  <div key={i} className="mb-0.5">
                    <div className="text-gray-700 text-[0.4rem] font-semibold">{exp.jobTitle}</div>
                    <div className="text-gray-600 text-[0.35rem]">{exp.company} • {exp.startDate}-{exp.endDate}</div>
                    <div className="text-gray-500 text-[0.3rem] space-y-0.1">
                      {exp.description.slice(0, 2).map((desc, j) => (
                        <div key={j} className="truncate">{desc}</div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
              
              {/* Education */}
              <div className="mb-1">
                <div className="text-gray-800 text-[0.45rem] font-bold">EDUCATION:</div>
                <div className="text-gray-700 text-[0.4rem] font-semibold">{fullResumeStructure.education[0].degree}</div>
                <div className="text-gray-600 text-[0.35rem]">{fullResumeStructure.education[0].institution} • {fullResumeStructure.education[0].graduationDate}</div>
              </div>
              
              {/* Skills */}
              <div>
                <div className="text-gray-800 text-[0.45rem] font-bold">TECHNICAL SKILLS:</div>
                <div className="flex flex-wrap gap-0.5 mt-0.5">
                  {fullResumeStructure.skills.technical.slice(0, 6).map((skill: string, i: number) => (
                    <span key={i} className="text-[0.3rem] bg-gray-100 text-gray-800 px-0.5 py-0.2 rounded">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        );
      
      case 'professional2':
        return (
          <div className="bg-white rounded-lg p-2 h-full border border-gray-200 overflow-y-auto">
            {/* Full Professional2 Template Structure */}
            <div className="text-[0.5rem] leading-tight">
              {/* Header with profile photo */}
              <div className="relative h-10 bg-[#f8fafc] rounded mb-1 overflow-hidden">
                <div className="absolute left-1 top-1 w-4 h-5 bg-gray-300 border border-[#0056b3] rounded-full"></div>
                <div className="absolute right-0 top-0 w-8 h-full bg-[#0056b3]"></div>
                <div className="absolute left-6 top-2 text-white font-black text-[0.35rem]">
                  {fullResumeStructure.personalInfo.fullName}
                </div>
              </div>
              
              {/* Job Title */}
              <div className="text-[0.4rem] text-gray-700 font-medium mb-1">
                {fullResumeStructure.personalInfo.jobTitle}
              </div>
              
              {/* Contact bar */}
              <div className="bg-[#f1f5f9] p-0.5 rounded flex justify-around text-[0.3rem] mb-1">
                <span className="text-gray-600">✉️</span>
                <span className="text-gray-600">📞</span>
                <span className="text-gray-600">📍</span>
              </div>
              
              {/* Summary */}
              <div className="mb-1">
                <div className="text-gray-800 text-[0.45rem] font-bold text-[#0056b3]">PROFESSIONAL SUMMARY:</div>
                <div className="text-gray-600 text-[0.35rem] line-clamp-2">{fullResumeStructure.summary}</div>
              </div>
              
              {/* Experience */}
              <div className="mb-1">
                <div className="text-gray-800 text-[0.45rem] font-bold text-[#0056b3]">PROFESSIONAL EXPERIENCE:</div>
                {fullResumeStructure.workExperience.map((exp, i) => (
                  <div key={i} className="mb-0.5">
                    <div className="text-gray-700 text-[0.4rem] font-semibold">{exp.jobTitle}</div>
                    <div className="text-gray-600 text-[0.35rem]">{exp.company} • {exp.startDate}-{exp.endDate}</div>
                    <div className="text-gray-500 text-[0.3rem] space-y-0.1">
                      {exp.description.slice(0, 2).map((desc, j) => (
                        <div key={j} className="truncate">{desc}</div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
              
              {/* Education */}
              <div className="mb-1">
                <div className="text-gray-800 text-[0.45rem] font-bold text-[#0056b3]">EDUCATION:</div>
                <div className="text-gray-700 text-[0.4rem] font-semibold">{fullResumeStructure.education[0].degree}</div>
                <div className="text-gray-600 text-[0.35rem]">{fullResumeStructure.education[0].institution} • {fullResumeStructure.education[0].graduationDate}</div>
              </div>
              
              {/* Skills */}
              <div>
                <div className="text-gray-800 text-[0.45rem] font-bold text-[#0056b3]">TECHNICAL SKILLS:</div>
                <div className="flex flex-wrap gap-0.5 mt-0.5">
                  {fullResumeStructure.skills.technical.slice(0, 6).map((skill: string, i: number) => (
                    <span key={i} className="text-[0.3rem] bg-blue-50 text-[#0056b3] px-0.5 py-0.2 rounded border border-blue-200">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        );
      
      default:
        return (
          <div className="bg-gray-100 rounded-lg p-3 h-full flex items-center justify-center">
            <div className="text-center text-gray-500">
              <div className="text-lg mb-1">📄</div>
              <div className="text-xs">{templateId}</div>
              <div className="text-xs">Template</div>
            </div>
          </div>
        );
    }
  };

  return (
    <div className={`w-full h-full ${className}`}>
      {renderTemplatePreview()}
    </div>
  );
};

export default TemplatePreview;
