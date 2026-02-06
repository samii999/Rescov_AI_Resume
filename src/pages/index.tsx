import Head from "next/head";
import Link from "next/link";
import Header from "../components/Header";
import Footer from "../components/Footer";

export default function Home() {
  return (
    <>
      <Head>
        <title>AI Resume & Cover Letter Builder</title>
        <meta
          name="description"
          content="Build ATS-friendly resumes and cover letters for free using AI."
        />
      </Head>

      {/* PAGE WRAPPER */}
      <main className="min-h-screen bg-gray-50 flex flex-col pt-24">
        <Header />

        {/* HERO SECTION */}
        <section className="flex-1 flex items-center">
          <div className="max-w-7xl mx-auto px-4 py-12 grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
            {/* LEFT CONTENT */}
            <div>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 leading-tight">
                Build a Job-Winning Resume & Cover Letter
              </h2>

              <p className="mt-4 text-base sm:text-lg text-gray-600">
                Paste your resume, add a job description, choose a template —
                our AI rewrites everything to match the job perfectly.
              </p>

              <div className="mt-6 flex flex-col sm:flex-row gap-4">
                <Link
                  href="/upload"
                  className="inline-flex justify-center items-center rounded-lg bg-blue-600 px-6 py-3 text-white font-medium hover:bg-blue-700 transition"
                >
                  Build Resume for Free
                </Link>

                <Link
                  href="#how-it-works"
                  className="inline-flex justify-center items-center rounded-lg border border-gray-300 px-6 py-3 text-gray-700 font-medium hover:bg-gray-100 transition"
                >
                  How it Works
                </Link>
              </div>
            </div>

            {/* RIGHT VISUAL - SPECIAL ANIMATED DEMO */}
            <div className="w-full relative">
              {/* Background glow effect */}
              <div className="absolute inset-0 bg-gradient-to-r from-blue-600/20 to-purple-600/20 rounded-2xl blur-xl"></div>
              
              {/* Main card */}
              <div className="relative bg-white rounded-2xl shadow-2xl p-8 border border-gray-100 overflow-hidden">
                {/* Animated background pattern */}
                <div className="absolute inset-0 opacity-5">
                  <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-blue-600 to-purple-600"></div>
                </div>
                
                <div className="relative z-10">
                  {/* Title with gradient text */}
                  <div className="text-center mb-6">
                    <h3 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                      AI Magic in Action
                    </h3>
                    <p className="text-sm text-gray-500 mt-2">Watch your resume transform</p>
                  </div>
                  
                  {/* Profile picture with animated border - Full size */}
                  <div className="relative w-full h-80 flex items-center justify-center">
                    {/* Animated border ring */}
                    <div className="absolute inset-2 rounded-full bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 animate-spin-slow opacity-75 blur-sm"></div>
                    
                    {/* Second animated ring */}
                    <div className="absolute inset-4 rounded-full bg-gradient-to-r from-purple-600 via-pink-600 to-blue-600 animate-spin-slow-reverse opacity-50 blur-sm"></div>
                    
                    {/* Profile image container - Much Larger */}
                    <div className="relative w-64 h-64 rounded-full overflow-hidden bg-white p-3">
                      <div className="w-full h-full rounded-full overflow-hidden">
                        <img 
                          src="/profile/hero.png" 
                          alt="AI Resume Builder Profile" 
                          className="w-full h-full object-cover"
                        />
                      </div>
                    </div>
                    
                    {/* Floating badges */}
                    <div className="absolute -top-6 -right-6 bg-green-500 text-white text-base px-4 py-2 rounded-full font-bold animate-bounce">
                      ✓ LIVE
                    </div>
                    <div className="absolute -bottom-6 -left-6 bg-blue-500 text-white text-base px-4 py-2 rounded-full font-bold animate-pulse">
                      AI
                    </div>
                  </div>
                  
                  {/* CTA button */}
                  <div className="mt-6 text-center">
                    <div className="inline-flex items-center px-4 py-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white text-sm font-medium rounded-full shadow-lg hover:shadow-xl transition-shadow">
                      <span>Try It Now</span>
                      <span className="ml-2">→</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* HOW IT WORKS */}
        <section id="how-it-works" className="bg-white py-12">
          <div className="max-w-7xl mx-auto px-4">
            <h3 className="text-2xl font-bold text-gray-900 text-center">
              How It Works
            </h3>

            <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
              {[
                {
                  title: "Upload Resume",
                  desc: "Paste or upload your existing resume.",
                },
                {
                  title: "Add Job Description",
                  desc: "Tell us what role you are applying for.",
                },
                {
                  title: "AI Optimization",
                  desc: "AI rewrites content to match the job.",
                },
                {
                  title: "Download PDF",
                  desc: "Get a clean, professional resume & cover letter.",
                },
              ].map((step, index) => (
                <div
                  key={index}
                  className="rounded-xl border bg-gray-50 p-6 text-center"
                >
                  <div className="text-blue-600 font-bold text-lg">
                    {index + 1}
                  </div>
                  <h4 className="mt-2 font-semibold text-gray-900">
                    {step.title}
                  </h4>
                  <p className="mt-1 text-sm text-gray-600">
                    {step.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* FOOTER */}
        <Footer />
      </main>
    </>
  );
}
