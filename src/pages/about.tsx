import Head from "next/head";
import Header from "../components/Header";
import Footer from "../components/Footer";

export default function About() {
  return (
    <>
      <Head>
        <title>About | AI Resume Builder</title>
        <meta
          name="description"
          content="Learn about AI Resume Builder - your free tool for creating ATS-friendly resumes and cover letters."
        />
      </Head>

      <main className="min-h-screen bg-gray-50 flex flex-col pt-24">
        <Header />

        {/* CONTENT */}
        <section className="flex-1">
          <div className="max-w-4xl mx-auto px-4 py-12">
            <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 text-center mb-8">
              About AI Resume Builder
            </h1>

            <div className="space-y-8">
              {/* Mission */}
              <div className="bg-white rounded-xl shadow-sm p-8">
                <h2 className="text-2xl font-semibold text-gray-900 mb-4">
                  Our Mission
                </h2>
                <p className="text-gray-600 leading-relaxed">
                  We believe everyone deserves access to professional resume tools that help them land their dream jobs. 
                  Our AI Resume Builder democratizes the resume optimization process, making it free and accessible to all job seekers.
                </p>
              </div>

              {/* What We Do */}
              <div className="bg-white rounded-xl shadow-sm p-8">
                <h2 className="text-2xl font-semibold text-gray-900 mb-4">
                  What We Do
                </h2>
                <div className="space-y-4">
                  <div className="flex items-start space-x-3">
                    <div className="flex-shrink-0 w-6 h-6 bg-blue-600 rounded-full flex items-center justify-center">
                      <span className="text-white text-sm font-bold">✓</span>
                    </div>
                    <p className="text-gray-600">
                      <strong>AI-Powered Optimization:</strong> Our advanced AI analyzes your resume and job descriptions to create perfectly tailored content that passes ATS systems.
                    </p>
                  </div>
                  <div className="flex items-start space-x-3">
                    <div className="flex-shrink-0 w-6 h-6 bg-blue-600 rounded-full flex items-center justify-center">
                      <span className="text-white text-sm font-bold">✓</span>
                    </div>
                    <p className="text-gray-600">
                      <strong>Professional Templates:</strong> Choose from our collection of modern, professional templates designed to impress recruiters.
                    </p>
                  </div>
                  <div className="flex items-start space-x-3">
                    <div className="flex-shrink-0 w-6 h-6 bg-blue-600 rounded-full flex items-center justify-center">
                      <span className="text-white text-sm font-bold">✓</span>
                    </div>
                    <p className="text-gray-600">
                      <strong>Cover Letter Generation:</strong> Automatically generate matching cover letters that complement your optimized resume.
                    </p>
                  </div>
                  <div className="flex items-start space-x-3">
                    <div className="flex-shrink-0 w-6 h-6 bg-blue-600 rounded-full flex items-center justify-center">
                      <span className="text-white text-sm font-bold">✓</span>
                    </div>
                    <p className="text-gray-600">
                      <strong>Free Forever:</strong> No hidden costs, no premium tiers. Professional resume building should be accessible to everyone.
                    </p>
                  </div>
                </div>
              </div>

              {/* How It Works */}
              <div className="bg-white rounded-xl shadow-sm p-8">
                <h2 className="text-2xl font-semibold text-gray-900 mb-4">
                  How It Works
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                  {[
                    {
                      step: "1",
                      title: "Upload or Create",
                      description: "Upload your existing resume or fill out our simple form."
                    },
                    {
                      step: "2", 
                      title: "Add Job Details",
                      description: "Optionally add a job description for targeted optimization."
                    },
                    {
                      step: "3",
                      title: "AI Processing", 
                      description: "Our AI rewrites your content to match the job perfectly."
                    },
                    {
                      step: "4",
                      title: "Download",
                      description: "Get your ATS-friendly resume and cover letter in PDF format."
                    }
                  ].map((item) => (
                    <div key={item.step} className="text-center">
                      <div className="w-12 h-12 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold text-lg mx-auto mb-3">
                        {item.step}
                      </div>
                      <h3 className="font-semibold text-gray-900 mb-2">{item.title}</h3>
                      <p className="text-sm text-gray-600">{item.description}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Why Choose Us */}
              <div className="bg-white rounded-xl shadow-sm p-8">
                <h2 className="text-2xl font-semibold text-gray-900 mb-4">
                  Why Choose AI Resume Builder?
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="flex items-start space-x-3">
                    <div className="text-blue-600 text-xl">🚀</div>
                    <div>
                      <h3 className="font-semibold text-gray-900 mb-1">Fast & Efficient</h3>
                      <p className="text-gray-600 text-sm">Create professional resumes in minutes, not hours.</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3">
                    <div className="text-blue-600 text-xl">🎯</div>
                    <div>
                      <h3 className="font-semibold text-gray-900 mb-1">ATS Optimized</h3>
                      <p className="text-gray-600 text-sm">Resumes designed to pass automated screening systems.</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3">
                    <div className="text-blue-600 text-xl">🔒</div>
                    <div>
                      <h3 className="font-semibold text-gray-900 mb-1">Privacy First</h3>
                      <p className="text-gray-600 text-sm">Your data is secure and never shared without consent.</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3">
                    <div className="text-blue-600 text-xl">💡</div>
                    <div>
                      <h3 className="font-semibold text-gray-900 mb-1">Smart Suggestions</h3>
                      <p className="text-gray-600 text-sm">AI-powered recommendations to improve your content.</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* FOOTER */}
        <Footer />
      </main>
    </>
  );
}