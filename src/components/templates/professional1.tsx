// components/templates/professional1.tsx
import React from 'react';

interface Professional1Props {
  data: {
    personalInfo: {
      fullName: string;
      jobTitle: string;
      email: string;
      phone: string;
      location: string;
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
    skills: string[] | { technical: string[]; soft: string[] }; // Handle both formats
    languages?: Array<{
      language: string;
      proficiency: string;
    }>;
  };
}

const Professional1: React.FC<Professional1Props> = ({ data }) => {
  // Helper function to get skills array regardless of format
  const getSkillsArray = () => {
    if (Array.isArray(data.skills)) {
      return data.skills;
    } else if (data.skills && typeof data.skills === 'object') {
      // Combine technical and soft skills if object format
      const skillsObj = data.skills as { technical: string[]; soft: string[] };
      return [...(skillsObj.technical || []), ...(skillsObj.soft || [])];
    }
    return [];
  };

  const skillsArray = getSkillsArray();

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
        
        {/* Header with Name */}
        <div style={{
          backgroundColor: '#1e40af',
          color: 'white',
          padding: '25px 40px',
          position: 'relative',
          height: '100px',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
        }}>
          {/* Geometric Bars in Top Right */}
          <div style={{
            position: 'absolute',
            top: 0,
            right: 0,
            height: '100%',
            width: '200px',
          }}>
            {/* Dark Blue Bar */}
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
            {/* Slate Gray Bar */}
            <div style={{
              position: 'absolute',
              right: '60px',
              top: '0',
              width: '80px',
              height: '100%',
              backgroundColor: '#94a3b8',
              transform: 'skewX(-35deg)',
              transformOrigin: 'top right',
            }}></div>
            {/* Bronze Bar */}
            <div style={{
              position: 'absolute',
              right: '110px',
              top: '0',
              width: '50px',
              height: '100%',
              backgroundColor: '#a38a68',
              transform: 'skewX(-35deg)',
              transformOrigin: 'top right',
            }}></div>
          </div>

          {/* Name in Header */}
          <div>
            <h1 style={{
              fontSize: '42px',
              fontWeight: 900,
              color: 'white',
              textTransform: 'uppercase',
              marginBottom: '8px',
              lineHeight: 1,
              letterSpacing: '1px',
            }}>
              {data.personalInfo.fullName.toUpperCase()}
            </h1>
            
            <h2 style={{
              fontSize: '20px',
              fontWeight: 500,
              color: '#dbeafe',
              opacity: 0.9,
              letterSpacing: '2px',
            }}>
              {data.personalInfo.jobTitle.toUpperCase()}
            </h2>
          </div>
        </div>
        
        {/* Split Layout */}
        <div style={{ 
          display: 'flex', 
          height: 'calc(297mm - 124px)',
        }}>
          
          {/* Left Sidebar (35%) */}
          <div style={{
            width: '35%',
            backgroundColor: 'white',
            padding: '15px 15px',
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
              boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#6b7280',
              fontSize: '14px',
            }}>
              PROFILE PHOTO
            </div>
            
            {/* Sidebar Content */}
            <div style={{ marginTop: '160px' }}>
              
              {/* Contact Section */}
              <div style={{ marginBottom: '20px' }}>
                <h3 style={{
                  fontSize: '14px',
                  fontWeight: 700,
                  textTransform: 'uppercase',
                  color: '#1e293b',
                  marginBottom: '15px',
                  paddingBottom: '5px',
                  borderBottom: '1px solid #e5e7eb',
                  letterSpacing: '1px',
                }}>CONTACT</h3>
                <div>
                  <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '12px',
                    marginBottom: '12px',
                    fontSize: '14px',
                    color: '#4b5563',
                  }}>
                    <span style={{ color: '#6b7280' }}>📞</span>
                    <span>{data.personalInfo.phone}</span>
                  </div>
                  <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '12px',
                    marginBottom: '12px',
                    fontSize: '14px',
                    color: '#4b5563',
                  }}>
                    <span style={{ color: '#6b7280' }}>✉️</span>
                    <span>{data.personalInfo.email}</span>
                  </div>
                  <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '12px',
                    marginBottom: '12px',
                    fontSize: '14px',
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
                  color: '#1e293b',
                  marginBottom: '15px',
                  paddingBottom: '5px',
                  borderBottom: '1px solid #e5e7eb',
                  letterSpacing: '1px',
                }}>SKILLS</h3>
                <div>
                  {skillsArray.length > 0 ? (
                    skillsArray.map((skill, index) => (
                      <div key={index} style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '8px',
                        marginBottom: '8px',
                        fontSize: '14px',
                        color: '#4b5563',
                      }}>
                        <div style={{
                          width: '4px',
                          height: '4px',
                          borderRadius: '50%',
                          backgroundColor: '#1e293b',
                        }}></div>
                        <span>{skill}</span>
                      </div>
                    ))
                  ) : (
                    <p style={{ fontSize: '14px', color: '#6b7280', fontStyle: 'italic' }}>
                      No skills listed
                    </p>
                  )}
                </div>
              </div>
              
              {/* Education Section */}
              <div>
                <h3 style={{
                  fontSize: '14px',
                  fontWeight: 700,
                  textTransform: 'uppercase',
                  color: '#1e293b',
                  marginBottom: '15px',
                  paddingBottom: '5px',
                  borderBottom: '1px solid #e5e7eb',
                  letterSpacing: '1px',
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
                        fontWeight: 700,
                        color: '#1e293b',
                        marginBottom: '2px',
                      }}>{edu.institution.toUpperCase()}</h4>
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

              {/* Languages */}
              {data.languages && data.languages.length > 0 && (
                <div style={{ marginTop: '30px' }}>
                  <h3 style={{
                    fontSize: '14px',
                    fontWeight: 700,
                    textTransform: 'uppercase',
                    color: '#1e293b',
                    marginBottom: '15px',
                    paddingBottom: '5px',
                    borderBottom: '1px solid #e5e7eb',
                    letterSpacing: '1px',
                  }}>LANGUAGES</h3>
                  <div>
                    {data.languages.map((lang, index) => (
                      <div key={index} style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        marginBottom: '8px',
                        fontSize: '14px',
                        color: '#4b5563',
                      }}>
                        <span>{lang.language}</span>
                        <span style={{
                          fontSize: '12px',
                          color: '#1e293b',
                          fontStyle: 'italic',
                        }}>{lang.proficiency}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
              
            </div>
          </div>
          
          {/* Right Main Content (65%) */}
          <div style={{
            width: '65%',
            padding: '25px 20px',
          }}>
            
            {/* Profile Summary */}
            <div style={{ marginBottom: '20px' }}>
              <h3 style={{
                fontSize: '16px',
                fontWeight: 700,
                textTransform: 'uppercase',
                color: '#1e293b',
                paddingBottom: '6px',
                borderBottom: '1px solid #e5e7eb',
                marginBottom: '12px',
                letterSpacing: '1px',
              }}>PROFILE SUMMARY</h3>
              <p style={{
                fontSize: '13px',
                lineHeight: 1.4,
                color: '#4b5563',
                textAlign: 'justify',
              }}>{(data.summary.length > 400 ? data.summary.slice(0, 397) + '...' : data.summary)}</p>
            </div>
            
            {/* Work Experience Timeline */}
            <div style={{ marginBottom: '25px' }}>
              <h3 style={{
                fontSize: '16px',
                fontWeight: 700,
                textTransform: 'uppercase',
                color: '#1e293b',
                paddingBottom: '8px',
                borderBottom: '1px solid #e5e7eb',
                marginBottom: '20px',
                letterSpacing: '1px',
              }}>WORK EXPERIENCE</h3>
              
              <div style={{
                position: 'relative',
                paddingLeft: '20px',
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
                      marginBottom: '20px',
                      paddingLeft: '24px',
                    }}>
                      {/* Timeline Node */}
                      <div style={{
                        position: 'absolute',
                        left: '-11px',
                        top: '8px',
                        width: '12px',
                        height: '12px',
                        borderRadius: '50%',
                        backgroundColor: '#1e293b',
                        border: '2px solid white',
                        boxShadow: '0 0 0 1px #e5e7eb',
                      }}></div>
                      
                      <div>
                        {/* Company & Dates */}
                        <div style={{
                          display: 'flex',
                          justifyContent: 'space-between',
                          alignItems: 'flex-start',
                          marginBottom: '4px',
                        }}>
                          <h4 style={{
                            fontSize: '16px',
                            fontWeight: 700,
                            color: '#1e293b',
                          }}>{job.company.toUpperCase()}</h4>
                          <span style={{
                            fontSize: '13px',
                            fontWeight: 600,
                            color: '#64748b',
                          }}>
                            {job.startDate} - {job.current ? 'Present' : job.endDate}
                          </span>
                        </div>
                        
                        {/* Job Title */}
                        <p style={{
                          fontSize: '14px',
                          fontStyle: 'italic',
                          color: '#a38a68',
                          marginBottom: '12px',
                          fontWeight: 500,
                        }}>{job.jobTitle}</p>
                        
                        {/* Job Description */}
                        <div style={{ paddingLeft: '15px' }}>
                          {job.description.map((item, idx) => (
                            <div key={idx} style={{
                              fontSize: '12px',
                              lineHeight: 1.4,
                              color: '#4b5563',
                              marginBottom: '6px',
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
            
            {/* References Grid */}
            <div style={{
              display: 'grid',
              gridTemplateColumns: '1fr 1fr',
              gap: '30px',
              marginTop: '40px',
            }}>
              <div>
                <h4 style={{
                  fontSize: '15px',
                  fontWeight: 700,
                  color: '#1e293b',
                  marginBottom: '4px',
                }}>Benjamin Shah</h4>
                <p style={{
                  fontSize: '12px',
                  color: '#64748b',
                  marginBottom: '2px',
                }}>Wardgets Inc. / CTO</p>
                <p style={{
                  fontSize: '12px',
                  color: '#4b5563',
                }}>Phone: 123-655-9902</p>
              </div>
              <div>
                <h4 style={{
                  fontSize: '15px',
                  fontWeight: 700,
                  color: '#1e293b',
                  marginBottom: '4px',
                }}>Kevin Stable</h4>
                <p style={{
                  fontSize: '12px',
                  color: '#64748b',
                  marginBottom: '2px',
                }}>Wardgets Inc. / CEO</p>
                <p style={{
                  fontSize: '12px',
                  color: '#4b5563',
                }}>Phone: 123-615-2900</p>
              </div>
            </div>
            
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

export default Professional1;