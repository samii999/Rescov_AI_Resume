import React from 'react';

interface PDFViewerProps {
  resumeText?: string;
  coverLetterText?: string;
  template?: string;
}

const PDFViewer: React.FC<PDFViewerProps> = ({ 
  resumeText, 
  coverLetterText, 
  template = 'modern' 
}) => {
  if (!resumeText) {
    return (
      <div className="w-full max-w-4xl mx-auto p-6 bg-white shadow-lg rounded-xl border border-gray-200">
        <div className="text-center py-12">
          <div className="text-gray-400 mb-4">
            <svg className="w-16 h-16 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
          </div>
          <h3 className="text-lg font-medium text-gray-900 mb-2">No Resume Generated Yet</h3>
          <p className="text-gray-500">Upload your resume and add a job description to generate an optimized version.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full max-w-4xl mx-auto p-6 bg-white shadow-lg rounded-xl border border-gray-200">
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Preview</h2>
        <p className="text-gray-600">Your optimized resume and cover letter</p>
      </div>

      {/* Resume Preview */}
      <div className="mb-8">
        <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center">
          <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
          </svg>
          Optimized Resume
        </h3>
        <div className="bg-gray-50 rounded-lg p-6 border border-gray-200">
          <div className="whitespace-pre-wrap text-gray-800 font-mono text-sm leading-relaxed">
            {resumeText}
          </div>
        </div>
      </div>

      {/* Cover Letter Preview */}
      {coverLetterText && (
        <div className="mb-8">
          <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center">
            <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
            </svg>
            Cover Letter
          </h3>
          <div className="bg-gray-50 rounded-lg p-6 border border-gray-200">
            <div className="whitespace-pre-wrap text-gray-800 font-mono text-sm leading-relaxed">
              {coverLetterText}
            </div>
          </div>
        </div>
      )}

      {/* Download Buttons */}
      <div className="flex flex-col sm:flex-row gap-4 mt-8">
        <button className="flex-1 bg-blue-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-blue-700 transition duration-300 flex items-center justify-center">
          <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
          </svg>
          Download Resume PDF
        </button>
        
        {coverLetterText && (
          <button className="flex-1 bg-green-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-green-700 transition duration-300 flex items-center justify-center">
            <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
            Download Cover Letter PDF
          </button>
        )}
        
        <button className="flex-1 bg-purple-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-purple-700 transition duration-300 flex items-center justify-center">
          <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
          </svg>
          Download Combined PDF
        </button>
      </div>

      {/* Template Info */}
      <div className="mt-6 p-4 bg-blue-50 rounded-lg border border-blue-200">
        <p className="text-sm text-blue-800">
          <strong>Template:</strong> {template.charAt(0).toUpperCase() + template.slice(1)} • 
          <strong className="ml-2">Format:</strong> ATS-Optimized • 
          <strong className="ml-2">Ready to apply!</strong>
        </p>
      </div>
    </div>
  );
};

export default PDFViewer;