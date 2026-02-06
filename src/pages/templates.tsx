import Head from "next/head";
import { useRouter } from "next/router";
import { useEffect } from "react";
import { useResume } from "../context/ResumeContext";
import Header from "../components/Header";
import Footer from "../components/Footer";
import TemplatePreview from "../components/TemplatePreview";

type Template = {
  id: string;
  name: string;
  description: string;
  color?: string; // optional color for preview
};

const templates: Template[] = [
  { id: "modern1", name: "Modern 1", description: "Clean sidebar layout with skills bars", color: "blue" },
  { id: "modern2", name: "Modern 2", description: "Centered header with skill tags", color: "green" },
  { id: "professional1", name: "Professional 1", description: "Classic centered layout with Lato font", color: "gray" },
  { id: "professional2", name: "Professional 2", description: "Two-column layout with dark sidebar", color: "darkgray" },
  { id: "creative1", name: "Creative 1", description: "Colorful header with red accent design", color: "red" },
  { id: "creative2", name: "Creative 2", description: "Timeline layout with teal sidebar", color: "teal" },
];

export default function Templates() {
  const router = useRouter();
  const { resumeText, jobDescription, selectedTemplate, setSelectedTemplate } = useResume();

  const handleContinue = () => {
    if (!selectedTemplate) return;
    
    // Check if user has resume content (job description is optional)
    if (!resumeText) {
      router.push("/upload");
    } else {
      router.push("/preview");
    }
  };

  return (
    <>
      <Head>
        <title>Select Template | AI Resume Builder</title>
      </Head>

      <main className="min-h-screen bg-gray-50 flex flex-col pt-24">
        <Header />

        {/* CONTENT */}
        <section className="flex-1">
          <div className="max-w-6xl mx-auto px-4 py-8">
            <h2 className="text-2xl font-bold text-gray-900 text-center mb-2">
              Select Resume & Cover Letter Style
            </h2>
            <p className="text-center text-gray-600 mb-6">
              The selected template will be applied to both your resume and cover letter.
            </p>

            {/* TEMPLATES GRID */}
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
              {templates.map((template) => (
                <div
                  key={template.id}
                  onClick={() => setSelectedTemplate(template.id)}
                  className={`cursor-pointer rounded-xl border p-6 shadow-lg transition transform hover:scale-105
                    ${
                      selectedTemplate === template.id
                        ? "border-blue-600 bg-blue-50 ring-2 ring-blue-400"
                        : "border-gray-300 bg-white hover:bg-gray-100"
                    }
                  `}
                >
                  {/* Preview Box */}
                  <div className="h-80 rounded-lg mb-4 overflow-hidden border border-gray-200 relative bg-white">
                    <TemplatePreview 
                      templateId={template.id}
                      className="w-full h-full"
                    />
                  </div>

                  <h3 className="text-lg font-semibold text-gray-900">{template.name}</h3>
                  <p className="mt-1 text-sm text-gray-600">{template.description}</p>

                  {selectedTemplate === template.id && (
                    <p className="mt-2 text-sm font-medium text-blue-600">Selected</p>
                  )}
                </div>
              ))}
            </div>

            {/* ACTION BUTTONS */}
            <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center">
              <button
                onClick={handleContinue}
                disabled={!selectedTemplate}
                className={`rounded-lg px-6 py-3 font-medium text-white transition
                  ${selectedTemplate
                    ? "bg-blue-600 hover:bg-blue-700"
                    : "bg-gray-400 cursor-not-allowed"
                  }
                `}
              >
                {!resumeText ? "Upload Resume" : "Continue to Preview"}
              </button>

              <button
                onClick={() => router.push("/upload")}
                className="rounded-lg border border-gray-300 px-6 py-3 text-gray-700 hover:bg-gray-100 transition"
              >
                Back
              </button>
            </div>
          </div>
        </section>

        {/* FOOTER */}
        <Footer />
      </main>
    </>
  );
}
