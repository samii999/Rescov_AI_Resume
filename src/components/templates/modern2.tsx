// components/templates/modern2.tsx
import React from 'react';

interface Modern2Props {
  data: {
    personalInfo: {
      fullName: string;
      jobTitle: string;
      email: string;
      phone: string;
      location: string;
      website?: string;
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
      graduationDate: string;
      gpa?: string;
    }>;
    skills: string[];
    languages?: Array<{
      language: string;
      proficiency: string;
    }>;
    references?: Array<{
      name: string;
      title: string;
      company: string;
      phone: string;
    }>;
  };
};

const Modern2: React.FC<Modern2Props> = ({ data }) => {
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
        
        {/* Light Gray Header Section */}
        <div style={{
          height: '140px',
          backgroundColor: '#e2e8f0',
          position: 'relative',
          overflow: 'hidden',
        }}>
          
          {/* Geometric Diagonal Bars - Top Right */}
          <div style={{
            position: 'absolute',
            top: 0,
            right: 0,
            height: '200px',
            width: '250px',
          }}>
            {/* Bar 1 - Dark Navy (Rightmost) */}
            <div style={{
              position: 'absolute',
              right: '0',
              top: '-20px',
              width: '140px',
              height: '140%',
              backgroundColor: '#1e293b',
              transform: 'skewX(-35deg)',
              transformOrigin: 'top right',
            }}></div>
            
            {/* Bar 2 - Slate Gray (Middle) */}
            <div style={{
              position: 'absolute',
              right: '70px',
              top: '-20px',
              width: '90px',
              height: '140%',
              backgroundColor: '#94a3b8',
              transform: 'skewX(-35deg)',
              transformOrigin: 'top right',
            }}></div>
            
            {/* Bar 3 - Bronze/Gold (Inner) */}
            <div style={{
              position: 'absolute',
              right: '130px',
              top: '-20px',
              width: '60px',
              height: '140%',
              backgroundColor: '#a38a68',
              transform: 'skewX(-35deg)',
              transformOrigin: 'top right',
            }}></div>
          </div>
        </div>
        
        {/* Split Layout - Sidebar & Main Content */}
        <div style={{
          display: 'flex',
          height: 'calc(100% - 140px)',
        }}>
          
          {/* Left Sidebar (30%) */}
          <div style={{
            width: '30%',
            backgroundColor: 'white',
            padding: '30px 25px',
            position: 'relative',
          }}>
            
            {/* Profile Photo */}
            <div style={{
              width: '160px',
              height: '200px',
              backgroundColor: '#e5e7eb',
              border: '4px solid white',
              position: 'absolute',
              top: '-60px',
              left: '25px',
              zIndex: 10,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#6b7280',
              fontSize: '14px',
            }}>
              PROFILE PHOTO
            </div>
            
            {/* Sidebar Content (Start below profile photo) */}
            <div style={{ marginTop: '160px' }}>
              
              {/* Contact Section */}
              <div style={{ marginBottom: '30px' }}>
                <h3 style={{
                  fontSize: '14px',
                  fontWeight: 700,
                  textTransform: 'uppercase',
                  letterSpacing: '0.15em',
                  color: '#000',
                  marginBottom: '20px',
                  paddingBottom: '8px',
                  borderBottom: '2px solid #e5e7eb',
                }}>CONTACT</h3>
                <div style={{ fontSize: '12px', color: '#4b5563' }}>
                  <div style={{ display: 'flex', alignItems: 'center', marginBottom: '12px' }}>
                    <span style={{ marginRight: '10px', color: '#6b7280' }}>📞</span>
                    <span>{data.personalInfo.phone}</span>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', marginBottom: '12px' }}>
                    <span style={{ marginRight: '10px', color: '#6b7280' }}>✉️</span>
                    <span>{data.personalInfo.email}</span>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', marginBottom: '12px' }}>
                    <span style={{ marginRight: '10px', color: '#6b7280' }}>📍</span>
                    <span>{data.personalInfo.location}</span>
                  </div>
                  {data.personalInfo.website && (
                    <div style={{ display: 'flex', alignItems: 'center', marginBottom: '12px' }}>
                      <span style={{ marginRight: '10px', color: '#6b7280' }}>🌐</span>
                      <span>{data.personalInfo.website}</span>
                    </div>
                  )}
                </div>
              </div>
              
              {/* Education Section */}
              <div style={{ marginBottom: '30px' }}>
                <h3 style={{
                  fontSize: '14px',
                  fontWeight: 700,
                  textTransform: 'uppercase',
                  letterSpacing: '0.15em',
                  color: '#000',
                  marginBottom: '20px',
                  paddingBottom: '8px',
                  borderBottom: '2px solid #e5e7eb',
                }}>EDUCATION</h3>
                <div>
                  {data.education.map((edu, index) => (
                    <div key={index} style={{ marginBottom: '20px' }}>
                      <div style={{
                        fontSize: '12px',
                        fontWeight: 700,
                        color: '#1e293b',
                        marginBottom: '6px',
                      }}>{edu.graduationDate}</div>
                      <h4 style={{
                        fontSize: '14px',
                        fontWeight: 700,
                        textTransform: 'uppercase',
                        color: '#000',
                        marginBottom: '4px',
                        lineHeight: 1.3,
                      }}>{edu.institution}</h4>
                      <p style={{
                        fontSize: '12px',
                        color: '#4b5563',
                        lineHeight: 1.4,
                      }}>{edu.degree}</p>
                      {edu.gpa && (
                        <p style={{
                          fontSize: '11px',
                          color: '#6b7280',
                          marginTop: '4px',
                          fontStyle: 'italic',
                        }}>GPA: {edu.gpa}</p>
                      )}
                    </div>
                  ))}
                </div>
              </div>
              
              {/* Skills Section */}
              <div>
                <h3 style={{
                  fontSize: '14px',
                  fontWeight: 700,
                  textTransform: 'uppercase',
                  letterSpacing: '0.15em',
                  color: '#000',
                  marginBottom: '20px',
                  paddingBottom: '8px',
                  borderBottom: '2px solid #e5e7eb',
                }}>SKILLS</h3>
                <div>
                  {data.skills && data.skills.length > 0 ? (
                    data.skills.map((skill: string, index: number) => (
                      <div key={index} style={{
                        display: 'flex',
                        alignItems: 'center',
                        marginBottom: '10px',
                        fontSize: '13px',
                        color: '#4b5563',
                      }}>
                        <div style={{
                          width: '6px',
                          height: '6px',
                          backgroundColor: '#1e293b',
                          marginRight: '10px',
                          flexShrink: 0,
                        }}></div>
                        <span>{skill}</span>
                      </div>
                    ))
                  ) : (
                    <p style={{ fontSize: '13px', color: '#6b7280', fontStyle: 'italic' }}>
                      No skills listed
                    </p>
                  )}
                </div>
              </div>
              
              {/* Languages Section */}
              {data.languages && data.languages.length > 0 && (
                <div style={{ marginBottom: '30px' }}>
                  <h3 style={{
                    fontSize: '14px',
                    fontWeight: 700,
                    textTransform: 'uppercase',
                    letterSpacing: '0.15em',
                    color: '#000',
                    marginBottom: '20px',
                    paddingBottom: '8px',
                    borderBottom: '2px solid #e5e7eb',
                  }}>LANGUAGES</h3>
                  <div>
                    {data.languages.map((lang, index) => (
                      <div key={index} style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        marginBottom: '10px',
                        fontSize: '13px',
                        color: '#4b5563',
                      }}>
                        <span style={{ fontWeight: 500 }}>{lang.language}</span>
                        <span style={{ 
                          fontSize: '11px', 
                          color: '#6b7280',
                          backgroundColor: '#f1f5f9',
                          padding: '2px 8px',
                          borderRadius: '12px'
                        }}>{lang.proficiency}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
              
            </div>
          </div>
          
          {/* Right Main Content (70%) */}
          <div style={{
            width: '70%',
            padding: '40px 30px 30px 30px',
          }}>
            
            {/* Name & Title Section */}
            <div style={{ marginBottom: '35px' }}>
              <h1 style={{
                fontSize: '48px',
                fontWeight: 900,
                color: '#000',
                marginBottom: '8px',
                lineHeight: 1,
                letterSpacing: '-0.5px',
              }}>{data.personalInfo.fullName.toUpperCase()}</h1>
              <h2 style={{
                fontSize: '18px',
                fontWeight: 500,
                textTransform: 'uppercase',
                color: '#64748b',
                marginBottom: '12px',
                letterSpacing: '0.15em',
              }}>{data.personalInfo.jobTitle.toUpperCase()}</h2>
              <div style={{
                width: '60px',
                height: '5px',
                backgroundColor: '#a38a68',
              }}></div>
            </div>
            
            {/* Profile Section */}
            <div style={{ marginBottom: '35px' }}>
              <h3 style={{
                fontSize: '16px',
                fontWeight: 700,
                textTransform: 'uppercase',
                color: '#000',
                paddingBottom: '10px',
                borderBottom: '1px solid #e5e7eb',
                marginBottom: '20px',
                letterSpacing: '0.1em',
              }}>PROFILE</h3>
              <p style={{
                fontSize: '14px',
                lineHeight: 1.6,
                color: '#4b5563',
                textAlign: 'justify',
              }}>{(data.summary.length > 700 ? data.summary.slice(0, 697) + '...' : data.summary)}</p>
            </div>
            
            {/* Work Experience Timeline */}
            <div style={{ marginBottom: '35px' }}>
              <h3 style={{
                fontSize: '16px',
                fontWeight: 700,
                textTransform: 'uppercase',
                color: '#000',
                paddingBottom: '10px',
                borderBottom: '1px solid #e5e7eb',
                marginBottom: '25px',
                letterSpacing: '0.1em',
              }}>WORK EXPERIENCE</h3>
              
              {/* Timeline Container */}
              <div style={{
                position: 'relative',
                paddingLeft: '24px',
              }}>
                {/* Vertical Timeline Line */}
                <div style={{
                  position: 'absolute',
                  left: '8px',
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
                      marginBottom: '28px',
                      paddingLeft: '24px',
                    }}>
                      {/* Timeline Node */}
                      <div style={{
                        position: 'absolute',
                        left: '2px',
                        top: '8px',
                        width: '14px',
                        height: '14px',
                        borderRadius: '50%',
                        backgroundColor: '#000',
                        border: '3px solid white',
                        boxShadow: '0 0 0 1px #e5e7eb',
                        zIndex: 2,
                      }}></div>
                      
                      <div>
                        {/* Company & Dates */}
                        <div style={{
                          display: 'flex',
                          justifyContent: 'space-between',
                          alignItems: 'flex-start',
                          marginBottom: '6px',
                        }}>
                          <h4 style={{
                            fontSize: '18px',
                            fontWeight: 700,
                            color: '#000',
                          }}>{job.company.toUpperCase()}</h4>
                          <span style={{
                            fontSize: '14px',
                            fontWeight: 600,
                            color: '#64748b',
                          }}>
                            {job.startDate} - {job.current ? 'Present' : job.endDate}
                          </span>
                        </div>
                        
                        {/* Job Title */}
                        <p style={{
                          fontSize: '15px',
                          fontStyle: 'italic',
                          color: '#a38a68',
                          marginBottom: '15px',
                          fontWeight: 500,
                        }}>{job.jobTitle}</p>
                        
                        {/* Job Description */}
                        <div style={{ paddingLeft: '15px' }}>
                          {job.description.map((item, idx) => (
                            <div key={idx} style={{
                              fontSize: '13px',
                              lineHeight: 1.6,
                              color: '#4b5563',
                              marginBottom: '8px',
                              position: 'relative',
                            }}>
                              <span style={{
                                position: 'absolute',
                                left: '-15px',
                                top: '8px',
                                width: '4px',
                                height: '4px',
                                borderRadius: '50%',
                                backgroundColor: '#94a3b8',
                              }}></span>
                              {item}
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            
            {/* References Section */}
            {data.references && data.references.length > 0 && (
              <div>
                <h3 style={{
                  fontSize: '16px',
                  fontWeight: 700,
                  textTransform: 'uppercase',
                  color: '#000',
                  paddingBottom: '10px',
                  borderBottom: '1px solid #e5e7eb',
                  marginBottom: '25px',
                  letterSpacing: '0.1em',
                }}>REFERENCE</h3>
                <div style={{
                  display: 'grid',
                  gridTemplateColumns: '1fr 1fr',
                  gap: '30px',
                }}>
                  {data.references.map((ref, index) => (
                    <div key={index} style={{ marginBottom: '15px' }}>
                      <h4 style={{
                        fontSize: '15px',
                        fontWeight: 700,
                        color: '#000',
                        marginBottom: '4px',
                      }}>{ref.name}</h4>
                      <p style={{
                        fontSize: '12px',
                        color: '#64748b',
                        marginBottom: '2px',
                      }}>{ref.title} / {ref.company}</p>
                      <p style={{
                        fontSize: '12px',
                        color: '#4b5563',
                      }}>Phone: {ref.phone}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
            
          </div>
        </div>
        
        {/* Dark Navy Footer */}
        <div style={{
          height: '24px',
          backgroundColor: '#1e293b',
          width: '100%',
          position: 'absolute',
          bottom: 0,
          left: 0,
        }}></div>
        
      </div>
    </div>
  );
};

export default Modern2;