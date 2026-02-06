import Head from "next/head";
import { useState, useEffect } from "react";
import { useResume } from "../context/ResumeContext";
import Header from "../components/Header";
import Footer from "../components/Footer";
import TSXTemplateLoader from "../components/TSXTemplateLoader";
import AICommandInterface from "../components/AICommandInterface";
import { downloadPDF } from "../utils/pdfGenerator";
import { getRequestStatus, trackGeminiRequest } from "../utils/requestTracker";

// Template data type
interface TemplateData {
  personalInfo: {
    fullName: string;
    jobTitle: string;
    email?: string;
    phone?: string;
    location?: string;
    website?: string;
    linkedin?: string;
    github?: string;
    portfolio?: string;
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
    startDate?: string;
    endDate?: string;
    graduationDate?: string;
    gpa?: string;
  }>;
  skills: {
    technical: string[];
    soft: string[];
  } | string[];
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
}

// Simple markdown renderer component
const MarkdownRenderer = ({ text }: { text: string }) => {
  const formatText = (text: string) => {
    return text
      // Convert bold text **text** to <strong>
      .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
      // Convert headings ## to styled divs
      .replace(/^## (.*$)/gim, '<div class="font-bold text-base text-gray-900 mt-3 mb-2">$1</div>')
      // Convert headings # to styled divs
      .replace(/^# (.*$)/gim, '<div class="font-bold text-lg text-gray-900 mt-3 mb-2">$1</div>')
      // Convert bullet points • item to styled list
      .replace(/^• (.*$)/gim, '<div class="flex items-start ml-2 mb-1"><span class="text-blue-500 mr-2">•</span><span class="text-sm">$1</span></div>')
      // Convert numbered lists 1. item to styled list
      .replace(/^\d+\. (.*$)/gim, '<div class="flex items-start ml-2 mb-1"><span class="text-purple-500 font-bold mr-2">$&</span><span class="text-sm">$1</span></div>')
      // Convert horizontal rules --- to divider
      .replace(/^---$/gim, '<div class="border-t border-gray-200 my-3"></div>')
      // Convert line breaks to proper spacing
      .replace(/\n\n/g, '<div class="mb-2"></div>')
      .replace(/\n/g, '<br />');
  };

  return (
    <div 
      className="text-sm leading-relaxed"
      dangerouslySetInnerHTML={{ __html: formatText(text) }}
    />
  );
};

const PreviewPage = () => {
  const { resumeText, jobDescription, selectedTemplate } = useResume();
  const [messages, setMessages] = useState([
    { 
      id: 1, 
      type: 'ai', 
      text: `👋 Hello! I'm your AI resume assistant. I can help you with:

## 🚀 My Services
• **Resume optimization** and improvements
• **Cover letter generation** 
• **Skills and experience** enhancements
• **ATS-friendly formatting**
• **Job-specific tailoring**
• **Real-time template editing** ✨

---

💡 **Tip:** Try asking me "Change my name to John Doe" or "Improve my summary" to see live edits!

What would you like to work on today?` 
    }
  ]);
  const [inputMessage, setInputMessage] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [coverLetter, setCoverLetter] = useState("");
  const [currentTemplateData, setCurrentTemplateData] = useState<TemplateData | null>(null);
  const [aiError, setAiError] = useState("");
  const [showAICommands, setShowAICommands] = useState(false);
  const [pendingChanges, setPendingChanges] = useState<Partial<TemplateData> | null>(null);
  const [originalData, setOriginalData] = useState<TemplateData | null>(null);
  const [showEditControls, setShowEditControls] = useState(false);
  const [requestStatus, setRequestStatus] = useState({ count: 0, remaining: 20, date: '', isResetToday: false });

  // Update request status every 30 seconds
  useEffect(() => {
    const updateRequestStatus = async () => {
      try {
        const response = await fetch('/api/request-status');
        if (response.ok) {
          const status = await response.json();
          setRequestStatus(status);
        }
      } catch (error) {
        console.error('Error fetching request status:', error);
        // Fallback to client-side tracking
        const clientStatus = getRequestStatus();
        setRequestStatus(clientStatus);
      }
    };

    updateRequestStatus();
    const interval = setInterval(updateRequestStatus, 30000);

    return () => clearInterval(interval);
  }, []);

  const handleSendMessage = async () => {
    if (!inputMessage.trim()) return;

    // Check current server request status before sending
    try {
      const statusResponse = await fetch('/api/request-status');
      if (statusResponse.ok) {
        const status = await statusResponse.json();
        if (status.remaining <= 0) {
          const limitMsg = { 
            id: messages.length + 2, 
            type: 'ai', 
            text: `⚠️ **Daily Limit Reached**

You've used all 20 Gemini API requests for today. The limit will reset tomorrow at midnight.

---

**Request Usage:**
• Chat messages: 1 request each
• Resume parsing: 3 requests
• Total used: ${status.count}/20

---

**Remaining Requests:** ${status.remaining}/20

Try again tomorrow when the limit resets.` 
          };
          setMessages(prev => [...prev, limitMsg]);
          return;
        }
      }
    } catch (error) {
      console.error('Error checking request status:', error);
    }

    const userMessage = {
      id: messages.length + 1,
      type: 'user',
      text: inputMessage
    };

    setMessages(prev => [...prev, userMessage]);
    const currentInput = inputMessage;
    setInputMessage('');
    setIsTyping(true);

    try {
      // Use Gemini AI with template data awareness
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          message: currentInput,
          resumeContext: resumeText,
          jobDescription: jobDescription,
          templateData: currentTemplateData
        })
      });

      if (response.ok) {
        const data = await response.json();
        
        // Update request status from server response
        if (data._requestTracking) {
          setRequestStatus({
            count: data._requestTracking.count,
            remaining: data._requestTracking.remaining,
            date: new Date().toISOString().split('T')[0],
            isResetToday: false
          });
        } else {
          // Fallback to client-side tracking
          const updatedStatus = getRequestStatus();
          setRequestStatus(updatedStatus);
        }
        
        const aiResponseText = data.response;

        // Check if response contains JSON template edit
        const jsonMatch = aiResponseText.match(/```json\s*([\s\S]*?)\s*```/);
        
        if (jsonMatch) {
          try {
            const jsonData = JSON.parse(jsonMatch[1]);
            
            if (jsonData.type === 'template_edit' && jsonData.changes) {
              // Store original data and pending changes
              setOriginalData(currentTemplateData);
              setPendingChanges(jsonData.changes);
              setShowEditControls(true);
              
              // Apply changes temporarily with proper merging
              const updatedData = currentTemplateData ? { 
                ...currentTemplateData, 
                ...jsonData.changes,
                // Handle nested objects properly
                personalInfo: {
                  ...currentTemplateData.personalInfo,
                  ...(jsonData.changes.personalInfo || {})
                },
                workExperience: jsonData.changes.workExperience || currentTemplateData.workExperience,
                education: jsonData.changes.education || currentTemplateData.education,
                skills: jsonData.changes.skills || currentTemplateData.skills
              } : jsonData.changes;
              setCurrentTemplateData(updatedData);

              // Create AI response message
              const aiResponse = {
                id: messages.length + 2,
                type: 'ai',
                text: `✨ **Template Updated!**

I've made the following changes to your resume:

${Object.entries(jsonData.changes).map(([key, value]) => {
  if (typeof value === 'object' && !Array.isArray(value)) {
    return `• **${key.charAt(0).toUpperCase() + key.slice(1)}**: Updated`;
  } else if (Array.isArray(value)) {
    return `• **${key.charAt(0).toUpperCase() + key.slice(1)}**: ${value.length} items updated`;
  } else {
    return `• **${key.charAt(0).toUpperCase() + key.slice(1)}**: ${value}`;
  }
}).join('\n')}

---

👀 **Review the changes** in the template preview on the right. Use the controls to **Keep** or **Revert** the changes.`
              };
              setMessages(prev => [...prev, aiResponse]);
              return;
            }
          } catch (parseError) {
            console.error('Failed to parse JSON response:', parseError);
          }
        }

        // Regular text response
        const aiResponse = {
          id: messages.length + 2,
          type: 'ai',
          text: aiResponseText
        };
        setMessages(prev => [...prev, aiResponse]);
      } else {
        // Handle rate limit (429) specifically
        if (response.status === 429) {
          const errorData = await response.json();
          const limitMsg = { 
            id: messages.length + 2, 
            type: 'ai', 
            text: `⚠️ **Daily Limit Reached**

${errorData.error || 'You have reached the daily Gemini API limit.'}

---

**Remaining Requests:** ${errorData.remaining || 0}/20

---

💡 **Tip:** The limit resets at midnight. Try again tomorrow!` 
          };
          setMessages(prev => [...prev, limitMsg]);
        } else {
          throw new Error('Failed to get AI response');
        }
      }
    } catch (error) {
      const errorMessage = {
        id: messages.length + 2,
        type: 'ai',
        text: "❌ Sorry, I encountered an error. Please try again."
      };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsTyping(false);
    }
  };

  const editSpecificField = async (userRequest: string) => {
    // TODO: Implement field editing for TSX templates
    setTimeout(() => {
      const errorMsg = { 
        id: messages.length + 2, 
        type: 'ai', 
        text: "Field editing is being updated for the new TSX template system. Please use the 'Optimize my resume' feature for now." 
      };
      setMessages(prev => [...prev, errorMsg]);
      setIsTyping(false);
    }, 1000);
  };

  const optimizeResume = async () => {
    if (!resumeText) {
      const errorMsg = { 
        id: messages.length + 2, 
        type: 'ai', 
        text: "I don't see any resume text to optimize. Please upload your resume first." 
      };
      setMessages(prev => [...prev, errorMsg]);
      setIsTyping(false);
      return;
    }

    try {
      const response = await fetch('/api/optimize-resume', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          resumeText,
          jobDescription,
        }),
      });

      const data = await response.json();

      if (data.optimizedResume) {
        const successMsg = { 
          id: messages.length + 2, 
          type: 'ai', 
          text: `I've optimized your resume! Here's what I improved:\n\n• Enhanced action verbs and impact statements\n• Better keyword optimization for ATS\n• Improved clarity and professional tone\n• Tailored content to match job requirements\n\nYou can see the optimized version in the template preview!` 
        };
        setMessages(prev => [...prev, successMsg]);
      } else {
        throw new Error(data.error);
      }
    } catch (error) {
      const errorMsg = { 
        id: messages.length + 2, 
        type: 'ai', 
        text: `Error: ${error instanceof Error ? error.message : 'Failed to optimize resume'}` 
      };
      setMessages(prev => [...prev, errorMsg]);
    }
    
    setIsTyping(false);
  };

  const generateCoverLetter = async () => {
    if (!resumeText) {
      const errorMsg = { 
        id: messages.length + 2, 
        type: 'ai', 
        text: "I don't see any resume text to generate a cover letter. Please upload your resume first." 
      };
      setMessages(prev => [...prev, errorMsg]);
      setIsTyping(false);
      return;
    }

    if (!jobDescription || jobDescription.trim().length < 10) {
      const errorMsg = { 
        id: messages.length + 2, 
        type: 'ai', 
        text: "⚠️ **Job Description Required**\n\nI need a job description to generate a targeted cover letter. Please add a job description first, then I can create a personalized cover letter that matches the job requirements!" 
      };
      setMessages(prev => [...prev, errorMsg]);
      setIsTyping(false);
      return;
    }

    try {
      const response = await fetch('/api/cover-letter', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          resumeText,
          jobDescription,
        }),
      });

      const data = await response.json();

      if (data.coverLetter) {
        setCoverLetter(data.coverLetter);
        
        const successMsg = { 
          id: messages.length + 2, 
          type: 'ai', 
          text: "I've generated a professional cover letter for you! It highlights your key achievements and connects them to the job requirements. You can see it in the preview panel." 
        };
        setMessages(prev => [...prev, successMsg]);
      } else {
        throw new Error(data.error);
      }
    } catch (error) {
      const errorMsg = { 
        id: messages.length + 2, 
        type: 'ai', 
        text: `Error: ${error instanceof Error ? error.message : 'Failed to generate cover letter'}` 
      };
      setMessages(prev => [...prev, errorMsg]);
    }
    
    setIsTyping(false);
  };

  const handleAIDataUpdate = (newData: any) => {
    console.log('AI Data Update:', newData); // Debug log
    setCurrentTemplateData(newData);
    setAiError("");
    
    const successMsg = { 
      id: messages.length + 2, 
      type: 'ai', 
      text: "✅ Resume updated successfully! The changes have been applied to your template." 
    };
    setMessages(prev => [...prev, successMsg]);
  };

  const handleAIError = (error: string) => {
    setAiError(error);
    
    const errorMsg = { 
      id: messages.length + 2, 
      type: 'ai', 
      text: `❌ Error: ${error}` 
    };
    setMessages(prev => [...prev, errorMsg]);
  };

  const handleTemplateDataChange = (data: TemplateData) => {
    setCurrentTemplateData(data);
  };

  const handleKeepChanges = () => {
    setPendingChanges(null);
    setOriginalData(null);
    setShowEditControls(false);
    
    const successMsg = { 
      id: messages.length + 2, 
      type: 'ai', 
      text: `✅ **Changes Kept!**

Your resume has been updated successfully. The changes are now permanent.

---

💡 **Need more edits?** Just ask me to make additional changes!` 
    };
    setMessages(prev => [...prev, successMsg]);
  };

  const handleRevertChanges = () => {
    if (originalData) {
      setCurrentTemplateData(originalData);
      setPendingChanges(null);
      setOriginalData(null);
      setShowEditControls(false);
      
      const revertMsg = { 
        id: messages.length + 2, 
        type: 'ai', 
        text: `↩️ **Changes Reverted**

Your resume has been restored to its previous state.

---

💡 **Want to try again?** Let me know what you'd like to change!` 
      };
      setMessages(prev => [...prev, revertMsg]);
    }
  };

  const handleDownloadPDF = async () => {
    if (!selectedTemplate) return;
    
    try {
      await downloadPDF(`resume-template-${selectedTemplate}`, `${currentTemplateData?.personalInfo?.fullName || 'resume'}.pdf`);
      
      const successMsg = { 
        id: messages.length + 2, 
        type: 'ai', 
        text: `📄 **PDF Downloaded Successfully!**

Your resume has been saved as a PDF file.

---

💡 **Tip:** You can now upload this PDF to job applications or share it with recruiters!` 
      };
      setMessages(prev => [...prev, successMsg]);
    } catch (error) {
      const errorMsg = { 
        id: messages.length + 2, 
        type: 'ai', 
        text: `❌ **PDF Download Failed**

There was an error generating your PDF. Please try again.

---

💡 **Tip:** Make sure your browser allows downloads and try again.` 
      };
      setMessages(prev => [...prev, errorMsg]);
    }
  };

  const toggleAICommands = () => {
    setShowAICommands(!showAICommands);
  };

  const handleQuickAction = (action: string) => {
    setInputMessage(action);
    handleSendMessage();
  };

  return (
    <>
      <Head>
        <title>Preview | Rescov</title>
      </Head>
      
      <main className="min-h-screen bg-gradient-to-br from-gray-50 via-blue-50/30 to-purple-50/20 flex flex-col pt-24">
        <Header />
        
        <div className="flex-1 flex flex-col lg:flex-row min-h-0">
          {/* Left Side - AI Chat Interface */}
          <div className="w-full lg:w-1/2 border-r border-gray-200/50 backdrop-blur-sm bg-white/90">
            {/* Enhanced Chat Header */}
            <div className="border-b border-gray-200/50 bg-gradient-to-r from-white to-blue-50/30 backdrop-blur-sm px-6 py-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="relative">
                    <div className="w-3 h-3 bg-gradient-to-r from-green-500 to-emerald-600 rounded-full animate-pulse"></div>
                    <div className="absolute inset-0 bg-gradient-to-r from-green-500 to-emerald-600 rounded-full animate-ping opacity-20"></div>
                  </div>
                  <div>
                    <h2 className="text-lg font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">AI Assistant</h2>
                    <p className="text-xs text-gray-600 font-medium">Always here to help</p>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  {/* Request Counter */}
                  <div className={`px-3 py-1 rounded-full text-xs font-medium ${
                    requestStatus.count >= 15 
                      ? 'bg-red-100 text-red-700 border border-red-200' 
                      : requestStatus.count >= 10 
                      ? 'bg-yellow-100 text-yellow-700 border border-yellow-200'
                      : 'bg-green-100 text-green-700 border border-green-200'
                  }`}>
                    <span className="flex items-center space-x-1">
                      <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M2 11a1 1 0 011-1h2a1 1 0 011 1v5a1 1 0 01-1 1H3a1 1 0 01-1-1v-5zM8 7a1 1 0 011-1h2a1 1 0 011 1v9a1 1 0 01-1 1H9a1 1 0 01-1-1V7zM14 4a1 1 0 011-1h2a1 1 0 011 1v12a1 1 0 01-1 1h-2a1 1 0 01-1-1V4z"/>
                      </svg>
                      <span>{requestStatus.count}/20 tokens used</span>
                    </span>
                  </div>
                  <button
                    onClick={async () => {
                      const actualUsed = prompt('How many tokens have you actually used on Gemini? (0-20)');
                      if (actualUsed) {
                        try {
                          const response = await fetch('/api/sync-requests', {
                            method: 'POST',
                            headers: { 'Content-Type': 'application/json' },
                            body: JSON.stringify({ actualUsed: parseInt(actualUsed) })
                          });
                          if (response.ok) {
                            const result = await response.json();
                            alert(`Synced! Server now shows ${result.serverCount} requests used, ${result.remaining} remaining.`);
                            // Refresh the request status
                            const statusResponse = await fetch('/api/request-status');
                            if (statusResponse.ok) {
                              const status = await statusResponse.json();
                              setRequestStatus(status);
                            }
                          }
                        } catch (error) {
                          alert('Failed to sync requests');
                        }
                      }
                    }}
                    className="px-2 py-1 text-xs bg-gray-100 hover:bg-gray-200 rounded-full transition-colors"
                    title="Sync with actual Gemini usage"
                  >
                    ⚡
                  </button>
                  <div className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                    <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                    <div className="w-2 h-2 bg-pink-500 rounded-full"></div>
                  </div>
                </div>
              </div>
            </div>

            {/* Enhanced Messages Area */}
            <div className="h-[500px] overflow-y-auto px-6 py-4 space-y-4 bg-gradient-to-b from-white/50 to-transparent">
              {messages.map((message) => (
                <div
                  key={message.id}
                  className={`flex ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  {message.type === 'ai' && (
                    <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-600 to-purple-600 flex items-center justify-center flex-shrink-0 mr-3 shadow-lg">
                      <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                      </svg>
                    </div>
                  )}
                  <div
                    className={`max-w-lg px-4 py-3 shadow-md ${
                      message.type === 'user'
                        ? 'bg-gradient-to-r from-gray-900 to-gray-800 text-white rounded-2xl rounded-br-sm border border-gray-700'
                        : 'bg-gradient-to-r from-blue-50 to-purple-50 text-gray-800 rounded-2xl rounded-bl-sm border border-blue-100'
                    }`}
                  >
                    <MarkdownRenderer text={message.text} />
                  </div>
                  {message.type === 'user' && (
                    <div className="w-8 h-8 rounded-full bg-gradient-to-br from-emerald-500 to-blue-600 flex items-center justify-center flex-shrink-0 ml-3 shadow-lg">
                      <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                      </svg>
                    </div>
                  )}
                </div>
              ))}
              
              {isTyping && (
                <div className="flex justify-start">
                  <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-600 to-purple-600 flex items-center justify-center flex-shrink-0 mr-3 shadow-lg">
                    <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <div className="bg-gradient-to-r from-blue-50 to-purple-50 text-gray-800 px-4 py-3 rounded-2xl rounded-bl-sm border border-blue-100 shadow-md">
                    <div className="flex space-x-1">
                      <div className="w-1.5 h-1.5 bg-blue-500 rounded-full animate-bounce"></div>
                      <div className="w-1.5 h-1.5 bg-purple-500 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                      <div className="w-1.5 h-1.5 bg-pink-500 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Enhanced Input Area */}
            <div className="border-t border-gray-200/50 bg-gradient-to-r from-white to-blue-50/30 backdrop-blur-sm p-4">
              <div className="flex items-end space-x-3">
                <div className="flex-1">
                  <input
                    type="text"
                    value={inputMessage}
                    onChange={(e) => setInputMessage(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                    placeholder="Ask me anything about your resume..."
                    className="w-full px-4 py-3 bg-gradient-to-r from-gray-50 to-blue-50/30 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm text-gray-900 placeholder-gray-500 transition-all shadow-sm"
                  />
                </div>
                <button
                  onClick={handleSendMessage}
                  className="w-10 h-10 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-xl hover:from-blue-700 hover:to-purple-700 transition-all duration-200 flex items-center justify-center shadow-lg hover:shadow-xl transform hover:scale-105"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                  </svg>
                </button>
              </div>
              
              {/* Enhanced Quick Actions */}
              <div className="flex flex-wrap gap-2 mt-3">
                <button 
                  onClick={() => handleQuickAction("Can you optimize my resume for this job?")}
                  className="text-xs text-gray-700 hover:text-white bg-gradient-to-r from-gray-100 to-gray-200 hover:from-blue-600 hover:to-purple-600 px-3 py-1.5 rounded-lg transition-all duration-200 border border-gray-200 hover:border-transparent shadow-sm hover:shadow-md"
                >
                  ✨ Optimize resume
                </button>
                <button 
                  onClick={() => handleQuickAction("Write a cover letter for this position")}
                  className="text-xs text-gray-700 hover:text-white bg-gradient-to-r from-gray-100 to-gray-200 hover:from-blue-600 hover:to-purple-600 px-3 py-1.5 rounded-lg transition-all duration-200 border border-gray-200 hover:border-transparent shadow-sm hover:shadow-md"
                >
                  📄 Cover letter
                </button>
                <button 
                  onClick={() => handleQuickAction("How can I improve my professional summary?")}
                  className="text-xs text-gray-700 hover:text-white bg-gradient-to-r from-gray-100 to-gray-200 hover:from-blue-600 hover:to-purple-600 px-3 py-1.5 rounded-lg transition-all duration-200 border border-gray-200 hover:border-transparent shadow-sm hover:shadow-md"
                >
                  📝 Improve summary
                </button>
                <button 
                  onClick={() => handleQuickAction("What skills should I highlight for this job?")}
                  className="text-xs text-gray-700 hover:text-white bg-gradient-to-r from-gray-100 to-gray-200 hover:from-blue-600 hover:to-purple-600 px-3 py-1.5 rounded-lg transition-all duration-200 border border-gray-200 hover:border-transparent shadow-sm hover:shadow-md"
                >
                  🎯 Highlight skills
                </button>
                <button 
                  onClick={toggleAICommands}
                  className="text-xs bg-gradient-to-r from-blue-600 to-purple-600 text-white hover:from-blue-700 hover:to-purple-700 px-3 py-1.5 rounded-lg transition-all duration-200 shadow-md hover:shadow-lg transform hover:scale-105"
                >
                  🤖 AI Edit Mode
                </button>
              </div>
            </div>

            {/* AI Command Interface */}
            {showAICommands && (
              <div className="px-6 pb-4 bg-gradient-to-b from-transparent to-blue-50/20">
                <AICommandInterface
                  currentData={currentTemplateData}
                  templateType={selectedTemplate}
                  onDataUpdate={handleAIDataUpdate}
                  onError={handleAIError}
                />
              </div>
            )}
          </div>

          {/* Right Side - CV Preview */}
          <div className="w-full lg:w-1/2 bg-gradient-to-br from-white to-gray-50">
            {/* Enhanced Preview Header */}
            <div className="border-b border-gray-200/50 bg-gradient-to-r from-white to-purple-50/30 px-6 py-4">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-lg font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">Resume Preview</h3>
                  <p className="text-xs text-gray-600 font-medium mt-0.5">Live template preview</p>
                </div>
                {selectedTemplate && (
                  <div className="flex items-center space-x-2">
                    <div className="relative">
                      <div className="w-2 h-2 bg-gradient-to-r from-green-500 to-emerald-600 rounded-full"></div>
                      <div className="absolute inset-0 bg-gradient-to-r from-green-500 to-emerald-600 rounded-full animate-ping opacity-30"></div>
                    </div>
                    <span className="text-xs text-gray-700 font-medium">Template active</span>
                  </div>
                )}
              </div>
            </div>
            
            {/* Enhanced Preview Content */}
            <div className="h-[calc(100vh-200px)] overflow-auto bg-gradient-to-b from-gray-50 to-white">
              {selectedTemplate ? (
                <div className="min-h-full">
                  {/* Edit Controls */}
                  {showEditControls && (
                    <div className="sticky top-0 z-10 bg-gradient-to-r from-blue-50 to-purple-50 border-b border-blue-200 p-4 shadow-lg">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-2">
                          <div className="w-3 h-3 bg-yellow-500 rounded-full animate-pulse"></div>
                          <span className="text-sm font-medium text-gray-700">🔔 AI Changes Pending</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <button
                            onClick={handleRevertChanges}
                            className="px-4 py-2 bg-gray-500 hover:bg-gray-600 text-white text-sm font-medium rounded-lg transition-colors duration-200 shadow-md hover:shadow-lg"
                          >
                            ↩️ Revert
                          </button>
                          <button
                            onClick={handleKeepChanges}
                            className="px-4 py-2 bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white text-sm font-medium rounded-lg transition-all duration-200 shadow-md hover:shadow-lg"
                          >
                            ✅ Keep Changes
                          </button>
                        </div>
                      </div>
                    </div>
                  )}
                  
                  {/* Template Content */}
                  <div id={`resume-template-${selectedTemplate}`}>
                    <TSXTemplateLoader 
                      selectedTemplate={selectedTemplate} 
                      resumeText={resumeText}
                      externalData={currentTemplateData}
                      onDataChange={handleTemplateDataChange}
                      onRequestTracking={(tracking) => {
                        setRequestStatus({
                          count: tracking.count,
                          remaining: tracking.remaining,
                          date: new Date().toISOString().split('T')[0],
                          isResetToday: false
                        });
                      }}
                    />
                  </div>
                  
                  {/* PDF Download Button */}
                  <div className="sticky bottom-0 bg-gradient-to-r from-white to-gray-50 border-t border-gray-200 p-4">
                    <button
                      onClick={handleDownloadPDF}
                      className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white py-3 px-6 rounded-xl transition-all duration-200 shadow-lg hover:shadow-xl transform hover:scale-105 flex items-center justify-center space-x-2"
                    >
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                      </svg>
                      <span className="font-medium">📄 Download Resume as PDF</span>
                    </button>
                  </div>
                </div>
              ) : (
                <div className="h-full flex items-center justify-center p-8 bg-gradient-to-br from-gray-50/50 to-blue-50/30">
                  <div className="text-center max-w-sm">
                    <div className="w-16 h-16 bg-gradient-to-r from-blue-100 to-purple-100 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg">
                      <svg className="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                      </svg>
                    </div>
                    <h3 className="text-lg font-bold text-gray-900 mb-2">No template selected</h3>
                    <p className="text-sm text-gray-600 mb-6">Choose a template to see your resume preview</p>
                    <button 
                      onClick={() => window.location.href = '/templates'}
                      className="text-sm text-white bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 px-6 py-2 rounded-lg transition-all duration-200 shadow-lg hover:shadow-xl transform hover:scale-105"
                    >
                      Browse templates
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
        
        <Footer />
      </main>
    </>
  );
};

export default PreviewPage;
