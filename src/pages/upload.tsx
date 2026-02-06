import { useState } from "react";
import Head from "next/head";
import { useRouter } from "next/router";
import { useResume } from "../context/ResumeContext";
import Header from "../components/Header";
import Footer from "../components/Footer";

export default function Upload() {
  const router = useRouter();
  const { 
    resumeText, 
    setResumeText, 
    selectedTemplate,
    hasUploadedResume,
    setHasUploadedResume
  } = useResume();
  
  const [error, setError] = useState("");

  const handleTextSubmit = () => {
    if (!resumeText || resumeText.trim().length < 50) {
      setError("Please enter your resume information (minimum 50 characters)");
      return;
    }

    setError("");
    setHasUploadedResume(true);
    
    // Go directly to templates - all editing including job description will be done in chat
    if (selectedTemplate) {
      router.push("/preview");
    } else {
      router.push("/templates");
    }
  };

  return (
    <>
      <Head>
        <title>Upload Resume | Rescov</title>
      </Head>
      
      <main className="min-h-screen bg-gray-50 flex flex-col pt-24">
        <Header />
        
        <div className="flex-1 flex items-center justify-center px-4 py-12">
          <div className="w-full max-w-2xl">
            {/* Background decoration */}
            <div className="absolute inset-0 bg-gradient-to-r from-blue-600/10 to-purple-600/10 rounded-3xl blur-3xl"></div>
            
            <div className="relative bg-white rounded-3xl shadow-2xl border border-gray-100 overflow-hidden">
              {/* Gradient header strip */}
              <div className="h-2 bg-gradient-to-r from-blue-600 to-purple-600"></div>
              
              <div className="p-8">
                <div className="text-center mb-8">
                  <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full mb-4">
                    <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
                    </svg>
                  </div>
                  <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-3">
                    Enter Your Resume Information
                  </h1>
                  <p className="text-gray-600 text-lg leading-relaxed">
                    Paste your complete resume information below. Include your name, contact info, summary, experience, education, and skills. You can provide job descriptions and make edits in the chat later.
                  </p>
                </div>

                <div className="space-y-6">
                  <div>
                    <label htmlFor="resumeText" className="block text-sm font-semibold text-gray-700 mb-2 flex items-center">
                      <svg className="w-4 h-4 mr-2 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                      </svg>
                      Resume Information *
                    </label>
                    <div className="relative">
                      <textarea
                        id="resumeText"
                        value={resumeText}
                        onChange={(e) => setResumeText(e.target.value)}
                        placeholder="Paste your complete resume here...

Example:
John Doe
john.doe@email.com | (555) 123-4567 | New York, NY

SUMMARY
Experienced software developer with 5 years of expertise...

EXPERIENCE
Senior Developer at Tech Corp (2020-2023)
- Led team of 5 developers
- Built scalable applications

EDUCATION
Bachelor of Science in Computer Science
University of Technology (2016-2020)

SKILLS
JavaScript, React, Node.js, Python, AWS"
                        className="w-full h-80 px-4 py-4 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none text-gray-900 placeholder-gray-400 transition-all duration-200 bg-gray-50 focus:bg-white"
                      />
                      <div className="absolute top-3 right-3">
                        <div className="w-2 h-2 rounded-full bg-gray-300 animate-pulse"></div>
                      </div>
                    </div>
                    <p className="text-sm text-gray-500 mt-2 flex items-center">
                      <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      Minimum 50 characters required
                    </p>
                  </div>

                  {error && (
                    <div className="bg-red-50 border-l-4 border-red-500 text-red-700 p-4 rounded-lg flex items-start">
                      <svg className="w-5 h-5 mr-2 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      {error}
                    </div>
                  )}

                  <div className="flex gap-4">
                    <button
                      onClick={handleTextSubmit}
                      className="flex-1 bg-gradient-to-r from-blue-600 to-purple-600 text-white py-4 px-8 rounded-xl hover:from-blue-700 hover:to-purple-700 transition-all duration-200 font-semibold shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 flex items-center justify-center"
                    >
                      <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                      </svg>
                      Continue to Templates
                    </button>
                    
                    <button
                      onClick={() => router.push('/')}
                      className="px-6 py-4 border-2 border-gray-300 text-gray-700 rounded-xl hover:bg-gray-50 transition-all duration-200 font-medium"
                    >
                      Back
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        <Footer />
      </main>
    </>
  );
}
