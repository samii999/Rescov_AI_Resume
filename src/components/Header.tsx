// src/components/Header.tsx
import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/router";
import { FiMenu, FiX } from "react-icons/fi";

const Header: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const router = useRouter();

  const toggleMenu = () => setIsOpen(!isOpen);

  const isActive = (path: string) => router.pathname === path;

  return (
    <header className="w-full bg-gradient-to-r from-black via-gray-900 to-black shadow-2xl fixed top-0 left-0 z-50 border-b border-gray-800">
      <div className="max-w-7xl mx-auto flex justify-between items-center px-6 py-5">
        {/* Enhanced Logo */}
        <Link href="/" className="group flex items-center space-x-3">
          {/* Logo Icon */}
          <div className="relative">
            <div className="w-12 h-12 bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl flex items-center justify-center shadow-lg group-hover:shadow-xl transition-all duration-300 group-hover:scale-105">
              <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
            </div>
            {/* Glow effect */}
            <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl blur-lg opacity-50 group-hover:opacity-75 transition-opacity duration-300"></div>
          </div>
          
          {/* Logo Text */}
          <div className="flex flex-col">
            <span className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent hover:from-blue-500 hover:to-purple-500 transition duration-300 font-serif leading-tight">
              Rescov
            </span>
            <span className="text-xs text-gray-400 font-medium tracking-wider">AI Resume Builder</span>
          </div>
        </Link>

        {/* Enhanced Desktop Nav */}
        <nav className="hidden md:flex items-center space-x-8">
          {[
            { href: "/", label: "Home" },
            { href: "/upload", label: "Upload" },
            { href: "/templates", label: "Templates" },
            { href: "/preview", label: "Preview" },
            { href: "/about", label: "About" },
            { href: "/contact", label: "Contact" }
          ].map((item) => (
            <Link 
              key={item.href}
              href={item.href} 
              className={`relative px-3 py-2 text-sm font-medium transition-all duration-300 ${
                isActive(item.href) 
                  ? 'text-white' 
                  : 'text-gray-300 hover:text-white'
              }`}
            >
              {item.label}
              {/* Active indicator */}
              {isActive(item.href) && (
                <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full"></div>
              )}
              {/* Hover effect */}
              <div className={`absolute inset-0 bg-gradient-to-r from-blue-600/10 to-purple-600/10 rounded-lg opacity-0 hover:opacity-100 transition-opacity duration-300 ${
                isActive(item.href) ? 'opacity-100' : ''
              }`}></div>
            </Link>
          ))}
        </nav>

        {/* Enhanced Mobile Menu Button */}
        <button
          onClick={toggleMenu}
          className="md:hidden relative p-2 text-gray-300 hover:text-white transition-all duration-300 hover:bg-gray-800 rounded-lg"
        >
          <div className="w-6 h-6 relative">
            {isOpen ? (
              <FiX className="w-6 h-6" />
            ) : (
              <FiMenu className="w-6 h-6" />
            )}
          </div>
        </button>
      </div>

      {/* Enhanced Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-gradient-to-b from-black to-gray-900 shadow-2xl border-t border-gray-800">
          <nav className="flex flex-col space-y-2 px-6 py-6">
            {[
              { href: "/", label: "Home" },
              { href: "/upload", label: "Upload" },
              { href: "/templates", label: "Templates" },
              { href: "/preview", label: "Preview" },
              { href: "/about", label: "About" },
              { href: "/contact", label: "Contact" }
            ].map((item) => (
              <Link 
                key={item.href}
                href={item.href} 
                onClick={toggleMenu}
                className={`relative px-4 py-3 rounded-lg text-sm font-medium transition-all duration-300 ${
                  isActive(item.href) 
                    ? 'text-white bg-gradient-to-r from-blue-600/20 to-purple-600/20 border border-blue-500/30' 
                    : 'text-gray-300 hover:text-white hover:bg-gray-800'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span>{item.label}</span>
                  {isActive(item.href) && (
                    <div className="w-2 h-2 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full"></div>
                  )}
                </div>
              </Link>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
};

export default Header;
