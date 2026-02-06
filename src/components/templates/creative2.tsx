import React from 'react';

interface Creative2Props {
  data: {
    personalInfo?: {
      fullName?: string;
      jobTitle?: string;
      email?: string;
      phone?: string;
      location?: string;
      website?: string;
      linkedin?: string;
      github?: string;
      portfolio?: string;
    };
    summary?: string;
    workExperience?: Array<{
      jobTitle?: string;
      company?: string;
      location?: string;
      startDate?: string;
      endDate?: string;
      current?: boolean;
      description?: string[];
    }>;
    education?: Array<{
      degree?: string;
      institution?: string;
      location?: string;
      startDate?: string;
      endDate?: string;
      gpa?: string;
    }>;
    skills?: {
      technical?: string[];
      soft?: string[];
    };
    languages?: Array<{
      language: string;
      proficiency: string;
    }>;
    projects?: Array<{
      name: string;
      description: string;
      technologies?: string[];
    }>;
  };
}

const Creative2: React.FC<Creative2Props> = ({ data }) => {
  const {
    personalInfo,
    summary,
    workExperience,
    education,
    skills,
    languages,
    projects,
  } = data;

  return (
    <div style={{
      background: '#f9fafb',
      minHeight: '100vh',
      padding: '20px',
      display: 'flex',
      justifyContent: 'center',
      fontFamily: 'Inter, sans-serif',
      WebkitPrintColorAdjust: 'exact',
      printColorAdjust: 'exact',
    }}>
      <div style={{
        width: '210mm',
        minHeight: '297mm',
        maxHeight: '297mm',
        background: '#fff',
        boxShadow: '0 10px 40px rgba(0,0,0,0.12)',
        borderRadius: 16,
        overflow: 'hidden',
        display: 'flex',
        flexDirection: 'row',
        position: 'relative',
      }}>
        {/* Sidebar */}
        <aside style={{
          width: '32%',
          background: '#f3e8ff',
          padding: '25px 20px',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'flex-start',
          gap: '20px',
        }}>
          {/* Profile Image Placeholder */}
          <div style={{
            width: 90,
            height: 90,
            borderRadius: '50%',
            background: '#ede9fe',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: '#a78bfa',
            fontWeight: 700,
            fontSize: 20,
            margin: '0 auto 16px auto',
          }}>
            PHOTO
          </div>
          {/* Contact Info */}
          {personalInfo && (
            <section style={{ width: '100%' }}>
              <h3 style={{ fontSize: 14, fontWeight: 700, color: '#7c3aed', letterSpacing: 2, marginBottom: 8 }}>Contact</h3>
              <ul style={{ fontSize: 13, color: '#4b5563', listStyle: 'none', padding: 0, margin: 0 }}>
                {personalInfo.email && <li>Email: {personalInfo.email}</li>}
                {personalInfo.phone && <li>Phone: {personalInfo.phone}</li>}
                {personalInfo.location && <li>Location: {personalInfo.location}</li>}
                {personalInfo.website && <li>Website: {personalInfo.website}</li>}
                {personalInfo.linkedin && <li>LinkedIn: {personalInfo.linkedin}</li>}
                {personalInfo.github && <li>GitHub: {personalInfo.github}</li>}
                {personalInfo.portfolio && <li>Portfolio: {personalInfo.portfolio}</li>}
              </ul>
            </section>
          )}
          {/* Skills */}
          {skills && ((skills.technical && skills.technical.length) || (skills.soft && skills.soft.length)) && (
            <section style={{ width: '100%' }}>
              <h3 style={{ fontSize: 14, fontWeight: 700, color: '#7c3aed', letterSpacing: 2, marginBottom: 8 }}>Skills</h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
                {skills.technical?.map((skill, i) => <span key={i} style={{ fontSize: 13 }}>{skill}</span>)}
                {skills.soft?.map((skill, i) => <span key={i} style={{ fontSize: 13, color: '#6d28d9' }}>{skill}</span>)}
              </div>
            </section>
          )}
          {/* Languages */}
          {languages && languages.length > 0 && (
            <section style={{ width: '100%' }}>
              <h3 style={{ fontSize: 14, fontWeight: 700, color: '#7c3aed', letterSpacing: 2, marginBottom: 8 }}>Languages</h3>
              <ul style={{ fontSize: 13, color: '#4b5563', listStyle: 'none', padding: 0, margin: 0 }}>
                {languages.map((lang, i) => (
                  <li key={i}>{lang.language} <span style={{ color: '#a78bfa', fontWeight: 500 }}>({lang.proficiency})</span></li>
                ))}
              </ul>
            </section>
          )}
          {/* Education */}
          {education && education.length > 0 && (
            <section style={{ width: '100%' }}>
              <h3 style={{ fontSize: 14, fontWeight: 700, color: '#7c3aed', letterSpacing: 2, marginBottom: 8 }}>Education</h3>
              <ul style={{ fontSize: 13, color: '#4b5563', listStyle: 'none', padding: 0, margin: 0 }}>
                {education.map((edu, i) => (
                  <li key={i} style={{ marginBottom: 8 }}>
                    <div style={{ fontWeight: 700 }}>{edu.degree}</div>
                    <div>{edu.institution}</div>
                    <div style={{ fontSize: 12, color: '#7c3aed' }}>{edu.startDate} - {edu.endDate}</div>
                    {edu.gpa && <div style={{ fontSize: 12 }}>GPA: {edu.gpa}</div>}
                  </li>
                ))}
              </ul>
            </section>
          )}
        </aside>
        {/* Main Content */}
        <main style={{ flex: 1, padding: '40px 32px', display: 'flex', flexDirection: 'column', gap: 32, overflowY: 'auto' }}>
          {/* Name and Title */}
          {personalInfo && (
            <header style={{ marginBottom: 16 }}>
              {personalInfo.fullName && <h1 style={{ fontSize: 34, fontWeight: 900, color: '#4b5563', margin: 0 }}>{personalInfo.fullName}</h1>}
              {personalInfo.jobTitle && <h2 style={{ fontSize: 18, fontWeight: 600, color: '#a78bfa', margin: 0, letterSpacing: 2 }}>{personalInfo.jobTitle}</h2>}
            </header>
          )}
          {/* Summary */}
          {summary && (
            <section>
              <h3 style={{ fontSize: 16, fontWeight: 700, color: '#7c3aed', letterSpacing: 2, marginBottom: 8 }}>Profile</h3>
              <p style={{ fontSize: 15, color: '#374151', lineHeight: 1.7, margin: 0 }}>{summary}</p>
            </section>
          )}
          {/* Projects */}
          {projects && projects.length > 0 && (
            <section>
              <h3 style={{ fontSize: 16, fontWeight: 700, color: '#7c3aed', letterSpacing: 2, marginBottom: 8 }}>Projects</h3>
              <ul style={{ fontSize: 14, color: '#4b5563', listStyle: 'none', padding: 0, margin: 0 }}>
                {projects.map((proj, i) => (
                  <li key={i} style={{ marginBottom: 12 }}>
                    <div style={{ fontWeight: 700, color: '#6d28d9' }}>{proj.name}</div>
                    <div>{proj.description}</div>
                    {proj.technologies && proj.technologies.length > 0 && (
                      <div style={{ fontSize: 12, color: '#a78bfa' }}>Tech: {proj.technologies.join(', ')}</div>
                    )}
                  </li>
                ))}
              </ul>
            </section>
          )}
          {/* Work Experience */}
          {workExperience && workExperience.length > 0 && (
            <section>
              <h3 style={{ fontSize: 16, fontWeight: 700, color: '#7c3aed', letterSpacing: 2, marginBottom: 8 }}>Experience</h3>
              <ul style={{ fontSize: 14, color: '#4b5563', listStyle: 'none', padding: 0, margin: 0 }}>
                {workExperience.map((job, i) => (
                  <li key={i} style={{ marginBottom: 16 }}>
                    <div style={{ fontWeight: 700 }}>{job.jobTitle} <span style={{ color: '#a78bfa', fontWeight: 500 }}>@ {job.company}</span></div>
                    <div style={{ fontSize: 13, color: '#7c3aed' }}>{job.startDate} - {job.current ? 'Present' : job.endDate}</div>
                    {job.location && <div style={{ fontSize: 12 }}>{job.location}</div>}
                    {job.description && job.description.length > 0 && (
                      <div style={{ margin: '8px 0 0 0', padding: 0 }}>
                        {job.description.map((desc, j) => (
                          <div key={j} style={{ fontSize: 13, color: '#374151', marginBottom: 4 }}>{desc}</div>
                        ))}
                      </div>
                    )}
                  </li>
                ))}
              </ul>
            </section>
          )}
        </main>
      </div>
    </div>
  );
};

export default Creative2;
