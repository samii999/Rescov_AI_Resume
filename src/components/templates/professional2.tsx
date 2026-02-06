// components/templates/professional2.tsx
import React from 'react';

interface Professional2Props {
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
    skills: string[];
    languages?: Array<{
      language: string;
      proficiency: string;
    }>;
  };
}

const Professional2: React.FC<Professional2Props> = ({ data }) => {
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
        
        {/* Blue Header with Name */}
        <div style={{
          backgroundColor: '#0056b3',
          color: 'white',
          padding: '40px 48px',
          borderRadius: '32px 32px 0 0',
          position: 'relative',
          overflow: 'hidden',
        }}>
          {/* Decorative Elements */}
          <div style={{
            position: 'absolute',
            top: 0,
            right: 0,
            height: '100%',
            width: '200px',
          }}>
            {/* Right Decorative Bar */}
            <div style={{
              position: 'absolute',
              right: '0',
              top: '0',
              width: '120px',
              height: '100%',
              backgroundColor: '#003d82',
              transform: 'skewX(-35deg)',
              transformOrigin: 'top right',
            }}></div>
            {/* Middle Decorative Bar */}
            <div style={{
              position: 'absolute',
              right: '60px',
              top: '0',
              width: '80px',
              height: '100%',
              backgroundColor: '#1e40af',
              transform: 'skewX(-35deg)',
              transformOrigin: 'top right',
            }}></div>
            {/* Inner Decorative Bar */}
            <div style={{
              position: 'absolute',
              right: '110px',
              top: '0',
              width: '50px',
              height: '100%',
              backgroundColor: '#3b82f6',
              transform: 'skewX(-35deg)',
              transformOrigin: 'top right',
            }}></div>
          </div>

          {/* Name in Header */}
          <div>
            <h1 style={{
              fontSize: '44px',
              fontWeight: 900,
              color: 'white',
              textTransform: 'uppercase',
              marginBottom: '12px',
              lineHeight: 1.1,
              letterSpacing: '-0.5px',
              maxWidth: '80%',
            }}>
              {data.personalInfo.fullName.toUpperCase()}
            </h1>
            
            <h2 style={{
              fontSize: '22px',
              fontWeight: 500,
              color: '#dbeafe',
              opacity: 0.9,
              letterSpacing: '2px',
              marginBottom: '30px',
            }}>
              {data.personalInfo.jobTitle.toUpperCase()}
            </h2>
          </div>

          {/* Contact Bar in Header */}
          <div style={{
            backgroundColor: 'rgba(255, 255, 255, 0.15)',
            padding: '16px 28px',
            borderRadius: '12px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '32px',
            maxWidth: '800px',
            backdropFilter: 'blur(10px)',
          }}>
            {/* Email */}
            <div style={{ display: 'flex', alignItems: 'center' }}>
              <span style={{ 
                color: 'white', 
                marginRight: '12px',
                fontSize: '16px'
              }}>✉️</span>
              <span style={{ 
                fontSize: '14px', 
                color: 'white',
                fontWeight: 500 
              }}>
                {data.personalInfo.email}
              </span>
            </div>
            
            {/* White Vertical Pipe */}
            <div style={{
              width: '1px',
              height: '20px',
              backgroundColor: 'white',
              opacity: 0.4,
            }}></div>
            
            {/* Phone */}
            <div style={{ display: 'flex', alignItems: 'center' }}>
              <span style={{ 
                color: 'white', 
                marginRight: '12px',
                fontSize: '16px'
              }}>📞</span>
              <span style={{ 
                fontSize: '14px', 
                color: 'white',
                fontWeight: 500 
              }}>
                {data.personalInfo.phone}
              </span>
            </div>
            
            {/* White Vertical Pipe */}
            <div style={{
              width: '1px',
              height: '20px',
              backgroundColor: 'white',
              opacity: 0.4,
            }}></div>
            
            {/* Location */}
            <div style={{ display: 'flex', alignItems: 'center' }}>
              <span style={{ 
                color: 'white', 
                marginRight: '12px',
                fontSize: '16px'
              }}>📍</span>
              <span style={{ 
                fontSize: '14px', 
                color: 'white',
                fontWeight: 500 
              }}>
                {data.personalInfo.location}
              </span>
            </div>
          </div>
        </div>
        
        {/* Main Content - Two Column Layout */}
        <div style={{ 
          display: 'flex', 
          gap: '40px',
          padding: '40px',
          height: 'calc(100% - 240px)',
        }}>
          
          {/* Left Column (60%) */}
          <div style={{ width: '60%' }}>
            
            {/* Profile Summary Section */}
            <div style={{ marginBottom: '40px' }}>
              <div style={{
                display: 'flex',
                alignItems: 'center',
                marginBottom: '20px',
              }}>
                <h3 style={{
                  fontSize: '18px',
                  fontWeight: 700,
                  color: '#0056b3',
                  textTransform: 'uppercase',
                  marginRight: '16px',
                  letterSpacing: '0.5px',
                  whiteSpace: 'nowrap',
                }}>
                  PROFILE SUMMARY
                </h3>
                <div style={{
                  width: '30%',
                  height: '1px',
                  backgroundColor: '#0056b3',
                  flexShrink: 0,
                }}></div>
              </div>
              
              <p style={{
                fontSize: '14px',
                lineHeight: 1.7,
                color: '#4b5563',
                textAlign: 'justify',
                paddingLeft: '8px',
              }}>
                {(data.summary.length > 700 ? data.summary.slice(0, 697) + '...' : data.summary)}
              </p>
            </div>
            
            {/* Work Experience Section */}
            <div style={{ marginBottom: '40px' }}>
              <div style={{
                display: 'flex',
                alignItems: 'center',
                marginBottom: '24px',
              }}>
                <h3 style={{
                  fontSize: '18px',
                  fontWeight: 700,
                  color: '#0056b3',
                  textTransform: 'uppercase',
                  marginRight: '16px',
                  letterSpacing: '0.5px',
                  whiteSpace: 'nowrap',
                }}>
                  WORK EXPERIENCE
                </h3>
                <div style={{
                  width: '30%',
                  height: '1px',
                  backgroundColor: '#0056b3',
                  flexShrink: 0,
                }}></div>
              </div>
              
              <div>
                {data.workExperience.map((job, index) => (
                  <div key={index} style={{ marginBottom: '32px' }}>
                    {/* Job Title and Dates */}
                    <div style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'flex-start',
                      marginBottom: '12px',
                    }}>
                      <div style={{ maxWidth: '70%' }}>
                        <h4 style={{
                          fontSize: '17px',
                          fontWeight: 700,
                          color: '#1f2937',
                          marginBottom: '6px',
                          lineHeight: 1.3,
                        }}>
                          {job.jobTitle}
                        </h4>
                        <p style={{
                          fontSize: '15px',
                          color: '#6b7280',
                          fontWeight: 600,
                        }}>
                          {job.company}
                        </p>
                      </div>
                      <span style={{
                        fontSize: '14px',
                        fontStyle: 'italic',
                        color: '#0056b3',
                        fontWeight: 700,
                        whiteSpace: 'nowrap',
                      }}>
                        {job.startDate} - {job.current ? 'PRESENT' : job.endDate}
                      </span>
                    </div>
                    
                    {/* Job Description Bullets */}
                    <div style={{ marginLeft: '20px' }}>
                      {job.description.map((item, idx) => (
                        <div key={idx} style={{
                          display: 'flex',
                          alignItems: 'flex-start',
                          marginBottom: '10px',
                          fontSize: '13px',
                          color: '#4b5563',
                          lineHeight: 1.6,
                        }}>
                          <span style={{
                            color: '#9ca3af',
                            marginRight: '12px',
                            marginTop: '7px',
                            fontSize: '6px',
                          }}>●</span>
                          <span>{item}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
          
          {/* Right Column (40%) */}
          <div style={{ width: '40%' }}>
            
            {/* Profile Photo Section */}
            <div style={{
              width: '160px',
              height: '200px',
              backgroundColor: '#e5e7eb',
              border: '6px solid #0056b3',
              borderRadius: '8px',
              marginBottom: '40px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#9ca3af',
              fontSize: '14px',
              marginLeft: 'auto',
              marginRight: 'auto',
            }}>
              PROFILE PHOTO
            </div>
            
            {/* Education Section */}
            <div style={{ marginBottom: '40px' }}>
              <div style={{
                display: 'flex',
                alignItems: 'center',
                marginBottom: '24px',
              }}>
                <h3 style={{
                  fontSize: '18px',
                  fontWeight: 700,
                  color: '#0056b3',
                  textTransform: 'uppercase',
                  marginRight: '16px',
                  letterSpacing: '0.5px',
                  whiteSpace: 'nowrap',
                }}>
                  EDUCATION
                </h3>
                <div style={{
                  width: '30%',
                  height: '1px',
                  backgroundColor: '#0056b3',
                  flexShrink: 0,
                }}></div>
              </div>
              
              <div>
                {data.education.map((edu, index) => (
                  <div key={index} style={{ marginBottom: '32px' }}>
                    {/* Degree and Dates */}
                    <div style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'flex-start',
                      marginBottom: '12px',
                    }}>
                      <div style={{ maxWidth: '70%' }}>
                        <h4 style={{
                          fontSize: '17px',
                          fontWeight: 700,
                          color: '#1f2937',
                          marginBottom: '6px',
                          lineHeight: 1.3,
                        }}>
                          {edu.degree}
                        </h4>
                        <p style={{
                          fontSize: '15px',
                          color: '#6b7280',
                          fontWeight: 600,
                        }}>
                          {edu.institution}
                        </p>
                      </div>
                      <span style={{
                        fontSize: '14px',
                        fontStyle: 'italic',
                        color: '#0056b3',
                        fontWeight: 700,
                        whiteSpace: 'nowrap',
                      }}>
                        {edu.graduationDate}
                      </span>
                    </div>
                    
                    {edu.gpa && (
                      <p style={{
                        fontSize: '13px',
                        color: '#6b7280',
                        marginLeft: '20px',
                        marginTop: '6px',
                        fontWeight: 500,
                      }}>
                        GPA: {edu.gpa}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </div>
            
            {/* Bottom Grid - Skills & Languages */}
            <div style={{
              display: 'grid',
              gridTemplateColumns: '1fr 1fr',
              gap: '40px',
              marginTop: '60px',
            }}>
              
              {/* Professional Skills */}
              <div>
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  marginBottom: '18px',
                }}>
                  <h3 style={{
                    fontSize: '16px',
                    fontWeight: 700,
                    color: '#0056b3',
                    textTransform: 'uppercase',
                    marginRight: '12px',
                    letterSpacing: '0.5px',
                    whiteSpace: 'nowrap',
                  }}>
                    PROFESSIONAL SKILL
                  </h3>
                  <div style={{
                    width: '30%',
                    height: '1px',
                    backgroundColor: '#0056b3',
                    flexShrink: 0,
                  }}></div>
                </div>
                
                <div>
                  {data.skills.map((skill, index) => (
                    <div key={index} style={{
                      display: 'flex',
                      alignItems: 'center',
                      marginBottom: '12px',
                      fontSize: '13px',
                      color: '#4b5563',
                    }}>
                      <span style={{
                        color: '#0056b3',
                        marginRight: '10px',
                        fontSize: '10px',
                        fontWeight: 'bold',
                      }}>▶</span>
                      <span style={{ lineHeight: 1.5 }}>{skill}</span>
                    </div>
                  ))}
                </div>
              </div>
              
              {/* Languages */}
              {data.languages && data.languages.length > 0 && (
                <div>
                  <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    marginBottom: '18px',
                  }}>
                    <h3 style={{
                      fontSize: '16px',
                      fontWeight: 700,
                      color: '#0056b3',
                      textTransform: 'uppercase',
                      marginRight: '12px',
                      letterSpacing: '0.5px',
                      whiteSpace: 'nowrap',
                    }}>
                      LANGUAGES
                    </h3>
                    <div style={{
                      width: '30%',
                      height: '1px',
                      backgroundColor: '#0056b3',
                      flexShrink: 0,
                    }}></div>
                  </div>
                  
                  <div>
                    {data.languages.map((lang, index) => (
                      <div key={index} style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        marginBottom: '14px',
                        fontSize: '13px',
                      }}>
                        <span style={{ 
                          color: '#4b5563', 
                          fontWeight: 600,
                          lineHeight: 1.5 
                        }}>
                          {lang.language}
                        </span>
                        <span style={{
                          color: '#0056b3',
                          fontSize: '12px',
                          fontStyle: 'italic',
                          fontWeight: 600,
                        }}>
                          {lang.proficiency}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
              
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Professional2;