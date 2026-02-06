// components/templates/modern1.tsx
import React from 'react';

interface Modern1Props {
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
      graduationDate: string;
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

const Modern1: React.FC<Modern1Props> = ({ data }) => {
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
        
        {/* Light Gray Header with Geometric Bars */}
        <div style={{
          height: '10%',
          minHeight: '80px',
          backgroundColor: '#f1f5f9',
          position: 'relative',
          overflow: 'hidden',
        }}>
          {/* Geometric Decorative Bars */}
          <div style={{
            position: 'absolute',
            top: 0,
            right: 0,
            height: '150%',
            width: '200px',
          }}>
            <div style={{
              position: 'absolute',
              right: '0',
              top: '0',
              width: '120px',
              height: '100%',
              backgroundColor: '#1e293b',
              transform: 'skewX(-35deg)',
              transformOrigin: 'top right',
            }}></div>
            <div style={{
              position: 'absolute',
              right: '60px',
              top: '0',
              width: '80px',
              height: '100%',
              backgroundColor: '#a38a68',
              transform: 'skewX(-35deg)',
              transformOrigin: 'top right',
            }}></div>
            <div style={{
              position: 'absolute',
              right: '110px',
              top: '0',
              width: '50px',
              height: '100%',
              backgroundColor: '#94a3b8',
              transform: 'skewX(-35deg)',
              transformOrigin: 'top right',
            }}></div>
          </div>
        </div>
        
        {/* Split Layout */}
        <div style={{
          display: 'flex',
          height: 'calc(100% - 80px)',
        }}>
          
          {/* Left Sidebar (35%) */}
          <div style={{
            width: '35%',
            backgroundColor: 'white',
            padding: '15px 15px',
          }}>
            
            {/* Contact Section */}
            <div style={{ marginBottom: '20px' }}>
              <h3 style={{
                fontSize: '14px',
                fontWeight: 700,
                textTransform: 'uppercase',
                color: '#000',
                marginBottom: '10px',
                paddingBottom: '4px',
                borderBottom: '1px solid #e5e7eb',
              }}>CONTACT</h3>
              <div>
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '12px',
                  marginBottom: '8px',
                  fontSize: '13px',
                  color: '#4b5563',
                }}>
                  <span style={{ color: '#6b7280' }}>📞</span>
                  <span>{data.personalInfo.phone}</span>
                </div>
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '12px',
                  marginBottom: '8px',
                  fontSize: '13px',
                  color: '#4b5563',
                }}>
                  <span style={{ color: '#6b7280' }}>✉️</span>
                  <span>{data.personalInfo.email}</span>
                </div>
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '12px',
                  marginBottom: '8px',
                  fontSize: '13px',
                  color: '#4b5563',
                }}>
                  <span style={{ color: '#6b7280' }}>📍</span>
                  <span>{data.personalInfo.location}</span>
                </div>
              </div>
            </div>
            
            {/* Skills Section */}
            <div style={{ marginBottom: '20px' }}>
              <h3 style={{
                fontSize: '14px',
                fontWeight: 700,
                textTransform: 'uppercase',
                color: '#000',
                marginBottom: '10px',
                paddingBottom: '4px',
                borderBottom: '1px solid #e5e7eb',
              }}>SKILLS</h3>
              <div>
                {data.skills.technical.map((skill, index) => (
                  <div key={index} style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px',
                    marginBottom: '6px',
                    fontSize: '13px',
                    color: '#4b5563',
                  }}>
                    <div style={{
                      width: '4px',
                      height: '4px',
                      borderRadius: '50%',
                      backgroundColor: '#000',
                    }}></div>
                    <span>{skill}</span>
                  </div>
                ))}
                {data.skills.soft.map((skill, index) => (
                  <div key={index} style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px',
                    marginBottom: '6px',
                    fontSize: '13px',
                    color: '#4b5563',
                  }}>
                    <div style={{
                      width: '4px',
                      height: '4px',
                      borderRadius: '50%',
                      backgroundColor: '#000',
                    }}></div>
                    <span>{skill}</span>
                  </div>
                ))}
              </div>
            </div>
            
            {/* Education Section */}
            <div>
              <h3 style={{
                fontSize: '14px',
                fontWeight: 700,
                textTransform: 'uppercase',
                color: '#000',
                marginBottom: '10px',
                paddingBottom: '4px',
                borderBottom: '1px solid #e5e7eb',
              }}>EDUCATION</h3>
              <div>
                {data.education.map((edu, index) => (
                  <div key={index} style={{ marginBottom: '15px' }}>
                    <div style={{
                      fontSize: '12px',
                      fontWeight: 600,
                      color: '#6b7280',
                      marginBottom: '4px',
                    }}>{edu.graduationDate}</div>
                    <h4 style={{
                      fontSize: '14px',
                      fontWeight: 600,
                      color: '#000',
                      marginBottom: '2px',
                    }}>{edu.institution}</h4>
                    <p style={{
                      fontSize: '14px',
                      color: '#4b5563',
                    }}>{edu.degree}</p>
                    {edu.gpa && (
                      <p style={{ fontSize: '12px', color: '#6b7280', marginTop: '4px' }}>
                        GPA: {edu.gpa}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </div>
            
          </div>
          
          {/* Right Main Content (65%) */}
          <div style={{
            width: '65%',
            padding: '25px 20px',
          }}>
            
            {/* Identity Section */}
            <div style={{ marginBottom: '20px' }}>
              <h1 style={{
                fontSize: '32px',
                fontWeight: 800,
                color: '#000',
                marginBottom: '5px',
                lineHeight: 1.1,
              }}>{data.personalInfo.fullName}</h1>
              <h2 style={{
                fontSize: '16px',
                fontWeight: 500,
                textTransform: 'uppercase',
                letterSpacing: '0.2em',
                color: '#6b7280',
                marginBottom: '8px',
              }}>{data.personalInfo.jobTitle.toUpperCase()}</h2>
              <div style={{
                width: '50px',
                height: '4px',
                backgroundColor: '#a38a68',
              }}></div>
            </div>
            
            {/* Professional Summary */}
            <div style={{ marginBottom: '20px' }}>
              <h3 style={{
                fontSize: '14px',
                fontWeight: 700,
                textTransform: 'uppercase',
                color: '#000',
                paddingBottom: '8px',
                borderBottom: '1px solid #e5e7eb',
                marginBottom: '10px',
              }}>PROFESSIONAL SUMMARY</h3>
              <p style={{
                fontSize: '13px',
                lineHeight: 1.4,
                color: '#4b5563',
              }}>{(data.summary.length > 400 ? data.summary.slice(0, 397) + '...' : data.summary)}</p>
            </div>
            
            {/* Work Experience Timeline */}
            <div style={{ marginBottom: '15px' }}>
              <h3 style={{
                fontSize: '13px',
                fontWeight: 700,
                textTransform: 'uppercase',
                color: '#000',
                paddingBottom: '8px',
                borderBottom: '1px solid #e5e7eb',
                marginBottom: '10px',
              }}>WORK EXPERIENCE</h3>
              
              <div style={{
                position: 'relative',
                paddingLeft: '15px',
              }}>
                {/* Vertical Timeline Line */}
                <div style={{
                  position: 'absolute',
                  left: 0,
                  top: 0,
                  bottom: 0,
                  width: '2px',
                  backgroundColor: '#e5e7eb',
                }}></div>
                
                {/* Experience Entries */}
                <div>
                  {data.workExperience.map((job, index) => (
                    <div key={index} style={{
                      position: 'relative',
                      marginBottom: '15px',
                      paddingLeft: '15px',
                    }}>
                      {/* Timeline Node */}
                      <div style={{
                        position: 'absolute',
                        left: '-9px',
                        top: '6px',
                        width: '10px',
                        height: '10px',
                        borderRadius: '50%',
                        backgroundColor: '#000',
                        border: '2px solid white',
                        boxShadow: '0 0 0 1px #e5e7eb',
                      }}></div>
                      
                      <div>
                        {/* Company and Dates */}
                        <div style={{
                          display: 'flex',
                          justifyContent: 'space-between',
                          alignItems: 'flex-start',
                          marginBottom: '5px',
                        }}>
                          <h4 style={{
                            fontSize: '14px',
                            fontWeight: 700,
                            color: '#000',
                          }}>{job.company}</h4>
                          <span style={{
                            fontSize: '12px',
                            fontWeight: 600,
                            color: '#6b7280',
                          }}>
                            {job.startDate} - {job.current ? 'Present' : job.endDate}
                          </span>
                        </div>
                        
                        {/* Job Title */}
                        <p style={{
                          fontSize: '13px',
                          fontStyle: 'italic',
                          color: '#a38a68',
                          marginBottom: '5px',
                        }}>{job.jobTitle}</p>
                        
                        {/* Job Description */}
                        <div style={{
                          fontSize: '12px',
                          color: '#4b5563',
                          lineHeight: 1.4,
                        }}>
                          {job.description.map((desc, descIndex) => (
                            <div key={descIndex} style={{ marginBottom: '3px' }}>
                              {desc}
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            
            {/* References */}
            {data.references && data.references.length > 0 && (
              <div style={{ marginBottom: '20px' }}>
                <h3 style={{
                  fontSize: '14px',
                  fontWeight: 700,
                  textTransform: 'uppercase',
                  color: '#000',
                  paddingBottom: '8px',
                  borderBottom: '1px solid #e5e7eb',
                  marginBottom: '15px',
                }}>REFERENCES</h3>
                <div style={{
                  display: 'grid',
                  gridTemplateColumns: '1fr 1fr',
                  gap: '30px',
                  marginTop: '20px',
                }}>
                  {data.references.map((ref, index) => (
                    <div key={index} style={{ marginBottom: '15px' }}>
                      <h4 style={{
                        fontSize: '14px',
                        fontWeight: 700,
                        color: '#000',
                        marginBottom: '2px',
                      }}>{ref.name}</h4>
                      <p style={{
                        fontSize: '12px',
                        color: '#6b7280',
                        marginBottom: '2px',
                      }}>{ref.title} / {ref.company}</p>
                      <p style={{
                        fontSize: '12px',
                        color: '#4b5563',
                      }}>{ref.phone}</p>
                      {ref.email && (
                        <p style={{ fontSize: '12px', color: '#4b5563' }}>{ref.email}</p>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}
            
          </div>
        </div>
        
        {/* Dark Navy Footer */}
        <div style={{
          height: '20px',
          backgroundColor: '#1e293b',
          width: '100%',
        }}></div>
        
      </div>
    </div>
  );
};

export default Modern1;