// src/components/Footer.tsx
import React from "react";
import Link from "next/link";
import { FiGithub, FiLinkedin, FiMail } from "react-icons/fi";

const Footer: React.FC = () => {
  return (
    <footer className="w-full bg-gray-100 mt-10 shadow-inner">
      <div className="max-w-7xl mx-auto px-6 py-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* App Info */}
          <div className="text-center md:text-left">
            <h2 className="text-xl font-bold text-blue-600">AI Resume Builder</h2>
            <p className="text-gray-600 mt-1 text-sm">Build professional resumes & cover letters instantly.</p>
          </div>

          {/* Social / Contact */}
          <div className="text-center md:text-right">
            <h3 className="text-lg font-semibold text-gray-900 mb-3">Connect</h3>
            <div className="flex justify-center md:justify-end space-x-4">
              <Link href="https://github.com/yourprofile" target="_blank">
                <FiGithub className="text-gray-700 hover:text-blue-500 transition duration-300 text-2xl" />
              </Link>
              <Link href="https://linkedin.com/in/yourprofile" target="_blank">
                <FiLinkedin className="text-gray-700 hover:text-blue-500 transition duration-300 text-2xl" />
              </Link>
              <Link href="mailto:youremail@example.com">
                <FiMail className="text-gray-700 hover:text-blue-500 transition duration-300 text-2xl" />
              </Link>
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-gray-200 py-4 text-center text-gray-500 text-sm">
        &copy; {new Date().getFullYear()} AI Resume Builder. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
