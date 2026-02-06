// src/components/ResumeForm.tsx
import React, { useState } from "react";
import { useResume } from "../context/ResumeContext";

interface ResumeFormProps {
  placeholder?: string;
}

const ResumeForm: React.FC<ResumeFormProps> = ({ placeholder }) => {
  const { resumeText, setResumeText } = useResume();

  const [fileError, setFileError] = useState<string | null>(null);
  const [uploading, setUploading] = useState(false);

  // Handle manual textarea input
  const handleTextChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setResumeText(e.target.value);
  };

  // Handle file upload
  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const allowedTypes = [
      "application/pdf",
      "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
      "text/plain",
    ];

    if (!allowedTypes.includes(file.type)) {
      setFileError("Unsupported file type. Upload PDF, DOCX, or TXT.");
      return;
    }

    setFileError(null);
    setUploading(true);

    // Convert file to text
    const text = await parseFileToText(file);
    setResumeText(text);
    setUploading(false);
  };

  // File parsing function
  const parseFileToText = (file: File): Promise<string> => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();

      reader.onload = (e) => {
        const content = e.target?.result as string;
        resolve(content);
      };

      reader.onerror = (err) => {
        reject(err);
      };

      if (file.type === "text/plain") {
        reader.readAsText(file);
      } else if (file.type === "application/pdf") {
        // For PDF, use simple text extraction (can improve later)
        reader.readAsArrayBuffer(file);
        reader.onload = (e) => {
          const buffer = e.target?.result as ArrayBuffer;
          const text = Array.from(new Uint8Array(buffer))
            .map((b) => String.fromCharCode(b))
            .join("");
          resolve(text);
        };
      } else {
        // DOCX parsing can be added later with libraries like 'docx' or 'mammoth'
        reader.readAsBinaryString(file);
        reader.onload = (e) => {
          const content = e.target?.result as string;
          resolve(content);
        };
      }
    });
  };

  return (
    <div className="w-full max-w-2xl mx-auto p-6 bg-white shadow-lg rounded-xl border border-gray-200">
      <h2 className="text-2xl font-semibold mb-4 text-gray-800 text-center">
        Upload or Paste Your Resume
      </h2>

      {/* File Upload */}
      <label className="flex flex-col items-center justify-center border-2 border-dashed border-blue-400 rounded-xl p-6 cursor-pointer hover:bg-blue-50 transition duration-300">
        <span className="text-gray-600 mb-2">
          {uploading ? "Uploading..." : "Click or Drag & Drop file here"}
        </span>
        <input
          type="file"
          className="hidden"
          accept=".pdf,.docx,.txt"
          onChange={handleFileUpload}
        />
      </label>
      {fileError && (
        <p className="text-red-500 text-sm mt-2 text-center">{fileError}</p>
      )}

      <div className="my-6">
        <span className="block text-gray-500 mb-2 text-center">OR</span>

        {/* Manual Resume Input */}
        <textarea
          value={resumeText}
          onChange={handleTextChange}
          placeholder={placeholder || "Paste or type your resume here..."}
          className="w-full h-64 p-4 border border-gray-300 rounded-xl shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-blue-400 transition duration-300 resize-none"
        />
      </div>

      {resumeText && (
        <p className="text-green-600 text-center mt-2">
          Resume ready! Proceed to template selection.
        </p>
      )}
    </div>
  );
};

export default ResumeForm;
