import React from 'react'
import { Link, useNavigate } from 'react-router'
import { FaInstagram, FaFacebook, FaLinkedin, FaWhatsapp } from 'react-icons/fa'
import { usePuterStore } from '~/lib/puter'

const Footer = () => {
  const currentYear = new Date().getFullYear()
  const navigate = useNavigate()
  const { auth } = usePuterStore()

  const handleSignOut = async () => {
    await auth.signOut()
    navigate('/auth')
  }

  return (
    <footer className="bg-gray-800 text-gray-300">
      <div className="max-w-7xl mx-auto px-6 py-16">
        {/* Main Grid */}
        <div className="grid grid-cols-1  md:grid-cols-4 gap-12 mb-12 ">
          {/* Brand Section */}
          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-2 mb-2">
              <div className="text-2xl font-bold ">AI Resume Analyzer</div>
            </div>
            <p className="text-gray-200 text-sm leading-relaxed">
              Next-gen Optimized Ultra-smart Resume Helped AI-powered Navigation
            </p>
            <div className="flex gap-3 mt-4">
              <a 
                href="https://www.instagram.com/soy_sheryo/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="bg-gradient-to-r from-pink-500 via-red-500 to-yellow-500 p-2 rounded-full hover:scale-110 transition-transform"
                aria-label="Instagram"
              >
                <FaInstagram className="w-5 h-5 text-white" />
              </a>
              <a 
                href="https://www.facebook.com/MG.SHEYO/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="bg-blue-600 p-2 rounded-full hover:scale-110 transition-transform hover:bg-blue-700"
                aria-label="Facebook"
              >
                <FaFacebook className="w-5 h-5 text-white" />
              </a>
              <a 
                href="https://www.linkedin.com/in/mostafa-el-nowishi-17a1962a4/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="bg-blue-700 p-2 rounded-full hover:scale-110 transition-transform hover:bg-blue-800"
                aria-label="LinkedIn"
              >
                <FaLinkedin className="w-5 h-5 text-white" />
              </a>
              <a 
                href="https://wa.me/201143897959" 
                target="_blank" 
                rel="noopener noreferrer"
                className="bg-green-500 p-2 rounded-full hover:scale-110 transition-transform hover:bg-green-600"
                aria-label="WhatsApp"
              >
                <FaWhatsapp className="w-5 h-5 text-white" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="flex flex-col gap-4 ">
            <h3 className="text-lg font-semibold">Quick Links</h3>
            <div className="flex flex-col gap-3">
              <Link to="/" className="text-gray-200 hover:text-white transition-colors">Home</Link>
              <Link to="/upload" className="text-gray-200 hover:text-white transition-colors">Upload Resume</Link>
              <Link to="/wipe" className="text-gray-200 hover:text-white transition-colors">Clear Data</Link>
            </div>
          </div>

            {/* Auth */}
            <div className="flex flex-col gap-4">
            <h3 className="text-lg font-semibold">Account</h3>
            <div className="flex flex-col gap-3">
              {auth.isAuthenticated ? (
                <button 
                  onClick={handleSignOut}
                  className="text-gray-200 hover:text-white transition-colors text-left cursor-pointer"
                >
                  Sign Out
                </button>
              ) : (
                <Link to="/auth" className="text-gray-200 hover:text-white transition-colors">
                  Sign In
                </Link>
              )}
            </div>
            </div>

        </div>

        {/* Divider */}
        <div className="border-t border-gray-400 my-8"></div>

        {/* Bottom Section */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="text-gray-200 text-sm">
            <p>Next-gen Optimized Ultra-smart Resume Helped AI-powered Navigation</p>
          </div>
          <div className="text-gray-200 text-sm">
            <p>Made by <span className="font-semibold text-white">Mostafa Genedy</span></p>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
