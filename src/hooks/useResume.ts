import { useState } from "react";

interface ResumeData {
  resumeText: string;
  jobDescription: string;
  optimizedResume?: string;
  coverLetter?: string;
}

export function useResume() {
  const [data, setData] = useState<ResumeData>({
    resumeText: "",
    jobDescription: "",
    optimizedResume: undefined,
    coverLetter: undefined,
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Update resume text or job description
  const updateField = (field: "resumeText" | "jobDescription", value: string) => {
    setData((prev) => ({ ...prev, [field]: value }));
  };

  // Call API to generate optimized resume + cover letter
  const generateOptimizedResume = async () => {
    if (!data.resumeText || !data.jobDescription) {
      setError("Resume and job description are required");
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const response = await fetch("/api/optimize", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          resumeText: data.resumeText,
          jobDescription: data.jobDescription,
        }),
      });

      const result = await response.json();
      if (result.error) {
        setError(result.error);
      } else {
        setData((prev) => ({
          ...prev,
          optimizedResume: result.optimizedResume,
          coverLetter: result.coverLetter, // Optional if your API also returns cover letter
        }));
      }
    } catch (err: any) {
      setError(err.message || "Failed to generate AI resume");
    } finally {
      setLoading(false);
    }
  };

  return {
    data,
    loading,
    error,
    updateField,
    generateOptimizedResume,
  };
}
