import React from 'react'
import { useNavigate } from 'react-router'
import { usePuterStore } from '~/lib/puter'

const Navbar = () => {
  const { auth } = usePuterStore();
  const navigate = useNavigate();

  return (
    <nav className='navbar flex flex-col md:flex-row items-center justify-between gap-4 '>
        <div onClick={() => navigate('/')} className="logo cursor-pointer">
          <p className='text-2xl font-bold text-gradient'>RESUMIND</p>
        </div>
        <div className='flex items-center gap-3 md:flex-row flex-col'>
          {auth.isAuthenticated && (
            <button 
              onClick={() => auth.signOut()} 
              className='primary-button'
            >
              Sign Out
            </button>
          )}
          <button 
            onClick={() => navigate('/upload')} 
            className='primary-button'
          >
            Upload Resume
          </button>
        </div>
    </nav>
  )
}

export default Navbar