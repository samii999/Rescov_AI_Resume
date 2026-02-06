// src/context/ResumeContext.tsx
import React, { createContext, useState, useContext, ReactNode } from "react";

// Define the shape of our context data
interface ResumeContextType {
  resumeText: string;
  setResumeText: (text: string) => void;
  jobDescription: string;
  setJobDescription: (desc: string) => void;
  selectedTemplate: string;
  setSelectedTemplate: (template: string) => void;
  // New states for the flow
  hasUploadedResume: boolean;
  setHasUploadedResume: (has: boolean) => void;
  wantsToEditResume: boolean;
  setWantsToEditResume: (wants: boolean) => void;
  wantsToAddJobDescription: boolean;
  setWantsToAddJobDescription: (wants: boolean) => void;
  formData: {
    name: string;
    email: string;
    phone: string;
    education: string;
    experience: string;
  };
  setFormData: (data: any) => void;
}

// Create the context with undefined as initial value
const ResumeContext = createContext<ResumeContextType | undefined>(undefined);

// Custom hook to safely consume the context
export const useResume = (): ResumeContextType => {
  const context = useContext(ResumeContext);
  if (context === undefined) {
    throw new Error("useResume must be used within a ResumeProvider");
  }
  return context;
};

// Provider component props
interface ResumeProviderProps {
  children: ReactNode;
}

// Context provider component
export const ResumeProvider: React.FC<ResumeProviderProps> = ({ children }) => {
  const [resumeText, setResumeText] = useState<string>("");
  const [jobDescription, setJobDescription] = useState<string>("");
  const [selectedTemplate, setSelectedTemplate] = useState<string>("");
  
  // New states for the flow
  const [hasUploadedResume, setHasUploadedResume] = useState<boolean>(false);
  const [wantsToEditResume, setWantsToEditResume] = useState<boolean>(false);
  const [wantsToAddJobDescription, setWantsToAddJobDescription] = useState<boolean>(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    education: "",
    experience: ""
  });

  const value: ResumeContextType = {
    resumeText,
    setResumeText,
    jobDescription,
    setJobDescription,
    selectedTemplate,
    setSelectedTemplate,
    hasUploadedResume,
    setHasUploadedResume,
    wantsToEditResume,
    setWantsToEditResume,
    wantsToAddJobDescription,
    setWantsToAddJobDescription,
    formData,
    setFormData,
  };

  return (
    <ResumeContext.Provider value={value}>
      {children}
    </ResumeContext.Provider>
  );
};
