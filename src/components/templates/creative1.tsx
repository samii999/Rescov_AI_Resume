// components/templates/CreativeTemplate.tsx
import React from 'react';

interface CreativeTemplateProps {
  data: {
    personalInfo: {
      fullName: string;
      jobTitle: string;
      email: string;
      phone: string;
      location: string;
      website?: string;
      linkedin?: string;
      github?: string;
      portfolio?: string;
    };
    summary: string;
    workExperience: Array<{
      jobTitle: string;
      company: string;
      location: string;
      startDate: string;
      endDate: string;
      current: boolean;
      description: string[];
    }>;
    education: Array<{
      degree: string;
      institution: string;
      location: string;
      startDate: string;
      endDate: string;
      gpa?: string;
    }>;
    skills: {
      technical: string[];
      soft: string[];
    };
    references?: Array<{
      name: string;
      title: string;
      company: string;
      phone: string;
      email?: string;
    }>;
  };
};

const CreativeTemplate: React.FC<CreativeTemplateProps> = ({ data }) => {
  return (
    <div style={{
      backgroundColor: '#f9fafb',
      padding: '20px',
      minHeight: '100vh',
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'flex-start',
      fontFamily: "'Inter', sans-serif",
      WebkitPrintColorAdjust: 'exact',
      printColorAdjust: 'exact',
    }}>
      {/* A4 Container */}
      <div className="a4-resume-container" style={{
        width: '210mm',
        height: '297mm',
        backgroundColor: 'white',
        boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
        position: 'relative',
        overflow: 'hidden',
        boxSizing: 'border-box',
      }}>
        
        {/* Header with Geometric Shapes */}
        <div className="relative h-[100px] bg-gray-300">
          {/* Diagonal Accent Bars */}
          <div className="absolute top-0 right-0 h-full overflow-hidden">
            {/* Darker Navy Blue Bar */}
            <div className="absolute -right-6 top-0 w-32 h-full bg-[#0f172a] skew-x-[-30deg]"></div>
            {/* Darker Bronze/Tan Bar */}
            <div className="absolute -right-12 top-0 w-24 h-full bg-[#7a5c3a] skew-x-[-30deg]"></div>
            {/* Darker Slate Gray Bar */}
            <div className="absolute -right-20 top-0 w-16 h-full bg-[#64748b] skew-x-[-30deg]"></div>
          </div>
          
          {/* Profile Image Placeholder */}
          <div className="absolute left-6 top-6 w-32 h-40 bg-gray-400 border-4 border-white shadow-lg print:shadow-none">
            {/* Replace with actual image */}
            <div className="w-full h-full flex items-center justify-center text-gray-600">
              PROFILE IMAGE
            </div>
          </div>
        </div>
        
        {/* Two Column Layout */}
        <div style={{
          display: 'flex',
          height: 'calc(297mm - 124px)',
        }}>
          {/* Left Sidebar (35%) */}
          <div style={{
            width: '35%',
            borderRight: '1px solid #e5e7eb',
            padding: '20px',
          }}>
            
            {/* Name & Title (Positioned in sidebar but visually in header) */}
            <div className="mt-20 mb-8">
              <h1 className="text-3xl font-black uppercase tracking-tight text-black mb-2">
                {data.personalInfo.fullName.toUpperCase()}
              </h1>
              <div className="mb-2">
                <h2 className="text-lg font-light uppercase tracking-[0.3em] text-gray-700">
                  {data.personalInfo.jobTitle.toUpperCase()}
                </h2>
                <div className="w-16 h-1 bg-[#7a5c3a] mt-1"></div>
              </div>
            </div>
            
            {/* Contact Section */}
            <section className="mb-8">
              <h3 className="text-sm font-bold uppercase tracking-[0.2em] text-gray-800 border-b border-gray-300 pb-2 mb-4">
                CONTACT
              </h3>
              <div className="space-y-3 text-sm text-gray-700">
                <div className="flex items-start space-x-3">
                  <svg className="w-4 h-4 text-gray-600 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z"/>
                  </svg>
                  <span>{data.personalInfo.phone}</span>
                </div>
                <div className="flex items-start space-x-3">
                  <svg className="w-4 h-4 text-gray-600 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z"/>
                    <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z"/>
                  </svg>
                  <span>{data.personalInfo.email}</span>
                </div>
                <div className="flex items-start space-x-3">
                  <svg className="w-4 h-4 text-gray-600 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd"/>
                  </svg>
                  <span>{data.personalInfo.location}</span>
                </div>
                {data.personalInfo.website && (
                  <div className="flex items-start space-x-3">
                    <svg className="w-4 h-4 text-gray-600 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M4.083 9h1.946c.089-1.546.383-2.97.837-4.118A6.004 6.004 0 004.083 9zM10 2a8 8 0 100 16 8 8 0 000-16zm0 2c-.076 0-.232.032-.465.262-.238.234-.497.623-.737 1.182-.389.907-.673 2.142-.766 3.556h3.936c-.093-1.414-.377-2.649-.766-3.556-.24-.56-.5-.948-.737-1.182C10.232 4.032 10.076 4 10 4zm3.971 5c-.089-1.546-.383-2.97-.837-4.118A6.004 6.004 0 0115.917 9h-1.946zm-2.003 2H8.032c.093 1.414.377 2.649.766 3.556.24.56.5.948.737 1.182.233.23.389.262.465.262.076 0 .232-.032.465-.262.238-.234.498-.623.737-1.182.389-.907.673-2.142.766-3.556zm1.166 4.118c.454-1.147.748-2.572.837-4.118h1.946a6.004 6.004 0 01-2.783 4.118zm-6.268 0C6.412 13.97 6.118 12.546 6.03 11H4.083a6.004 6.004 0 002.783 4.118z" clipRule="evenodd"/>
                    </svg>
                    <span>{data.personalInfo.website}</span>
                  </div>
                )}
              </div>
            </section>
            
            {/* Education Section */}
            <section className="mb-8">
              <h3 className="text-sm font-bold uppercase tracking-[0.2em] text-gray-800 border-b border-gray-300 pb-2 mb-4">
                EDUCATION
              </h3>
              <div className="space-y-6">
                {data.education.map((edu, index) => (
                  <div key={index} className="space-y-1">
                    <div className="text-sm font-bold text-gray-700">
                      {edu.startDate} - {edu.endDate}
                    </div>
                    <h4 className="font-bold uppercase text-gray-900 text-sm">
                      {edu.institution.toUpperCase()}
                    </h4>
                    <div className="flex items-start">
                      <span className="text-gray-600 mr-2">•</span>
                      <p className="text-gray-700 text-sm">{edu.degree}</p>
                    </div>
                    {edu.gpa && (
                      <p className="text-gray-600 text-xs mt-1">GPA: {edu.gpa}</p>
                    )}
                  </div>
                ))}
              </div>
            </section>
            
            {/* Skills Section */}
            <section className="mb-8">
              <h3 className="text-sm font-bold uppercase tracking-[0.2em] text-gray-800 border-b border-gray-300 pb-2 mb-4">
                SKILLS
              </h3>
              <div className="space-y-2">
                {data.skills.technical.map((skill, index) => (
                  <div key={index} className="flex items-center">
                    <span className="w-1.5 h-1.5 bg-gray-800 rounded-full mr-3"></span>
                    <span className="text-gray-700 text-sm">{skill}</span>
                  </div>
                ))}
                {data.skills.soft.map((skill, index) => (
                  <div key={index} className="flex items-center">
                    <span className="w-1.5 h-1.5 bg-gray-800 rounded-full mr-3"></span>
                    <span className="text-gray-700 text-sm">{skill}</span>
                  </div>
                ))}
              </div>
            </section>
          </div>
          
          {/* Right Column (65%) */}
          <div style={{
            width: '65%',
            padding: '20px',
          }}>
            
            {/* Profile Section */}
            <section className="mb-10">
              <h3 className="text-sm font-bold uppercase tracking-[0.2em] text-gray-800 border-b border-gray-300 pb-2 mb-4">
                PROFILE
              </h3>
              <p className="text-gray-700 text-sm leading-relaxed text-justify">
                {(data.summary.length > 700 ? data.summary.slice(0, 697) + '...' : data.summary)}
              </p>
            </section>
            
            {/* Work Experience with Timeline */}
            <section className="mb-10">
              <h3 className="text-sm font-bold uppercase tracking-[0.2em] text-gray-800 border-b border-gray-300 pb-2 mb-4">
                WORK EXPERIENCE
              </h3>
              
              {/* Timeline Container */}
              <div className="relative pl-6">
                {/* Vertical Timeline Line */}
                <div className="absolute left-0 top-0 bottom-0 w-px bg-gray-300"></div>
                
                <div className="space-y-8">
                  {data.workExperience.map((job, index) => (
                    <div key={index} className="relative">
                      {/* Timeline Node */}
                      <div className="absolute left-[-9px] top-2 w-4 h-4 bg-[#0f172a] rounded-full border-2 border-white"></div>
                      
                      <div className="ml-4">
                        {/* Company and Date */}
                        <div className="flex justify-between items-start mb-1">
                          <h4 className="font-bold text-gray-900 text-sm">
                            {job.company.toUpperCase()}
                          </h4>
                          <span className="text-gray-700 font-bold text-xs">
                            {job.startDate} - {job.current ? 'Present' : job.endDate}
                          </span>
                        </div>
                        
                        {/* Job Title */}
                        <p className="italic text-[#7a5c3a] text-sm mb-3">
                          {job.jobTitle}
                        </p>
                        
                        {/* Job Description */}
                        <ul className="space-y-1">
                          {job.description.map((item, idx) => (
                            <li key={idx} className="flex items-start text-gray-600 text-xs leading-relaxed">
                              <span className="text-gray-400 mr-2">•</span>
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </section>
            
            {/* References Section */}
            {data.references && data.references.length > 0 && (
              <section>
                <h3 className="text-sm font-bold uppercase tracking-[0.2em] text-gray-800 border-b border-gray-300 pb-2 mb-4">
                  REFERENCES
                </h3>
                <div className="grid grid-cols-2 gap-6">
                  {data.references.map((ref, index) => (
                    <div key={index} className="space-y-1">
                      <h4 className="font-bold text-gray-900 text-sm">{ref.name}</h4>
                      <p className="text-gray-600 text-xs">{ref.title} / {ref.company}</p>
                      <p className="text-gray-700 text-xs">Phone: {ref.phone}</p>
                      {ref.email && (
                        <p className="text-gray-700 text-xs">Email: {ref.email}</p>
                      )}
                    </div>
                  ))}
                </div>
              </section>
            )}
          </div>
        </div>
        
        {/* Dark Navy Footer Bar */}
        <div className="h-6 bg-[#0f172a] print:bg-[#0f172a]"></div>
      </div>
    </div>
  );
};

export default CreativeTemplate;