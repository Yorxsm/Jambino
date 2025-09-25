import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { MenuIcon, XIcon, WalletIcon } from 'lucide-react';
const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  return <header className="bg-white shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center">
            <Link to="/" className="flex-shrink-0">
              <img className="h-12 w-12 rounded-lg" src="/logo.png" alt="Jambino Logo" />
            </Link>
            <div className="hidden md:block ml-10">
              <div className="flex items-baseline space-x-4">
                <Link to="/" className="text-red-600 hover:bg-red-50 px-3 py-2 rounded-md font-bold">
                  Home
                </Link>
                <Link to="/predictions" className="text-gray-800 hover:bg-red-50 hover:text-red-600 px-3 py-2 rounded-md font-bold">
                  Predictions
                </Link>
                <Link to="/casino" className="text-gray-800 hover:bg-red-50 hover:text-red-600 px-3 py-2 rounded-md font-bold">
                  Casino
                </Link>
                <Link to="/dashboard" className="text-gray-800 hover:bg-red-50 hover:text-red-600 px-3 py-2 rounded-md font-bold">
                  Dashboard
                </Link>
                <Link to="/about" className="text-gray-800 hover:bg-red-50 hover:text-red-600 px-3 py-2 rounded-md font-bold">
                  About
                </Link>
              </div>
            </div>
          </div>
          <div className="hidden md:block">
            <button className="bg-red-600 text-white px-4 py-2 rounded-md flex items-center font-bold hover:bg-red-700 transition">
              <WalletIcon className="mr-2 h-5 w-5" />
              Connect Wallet
            </button>
          </div>
          <div className="md:hidden">
            <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="inline-flex items-center justify-center p-2 rounded-md text-gray-700 hover:text-red-600 hover:bg-red-50 focus:outline-none">
              {isMenuOpen ? <XIcon className="block h-6 w-6" /> : <MenuIcon className="block h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>
      {isMenuOpen && <div className="md:hidden absolute w-full bg-white shadow-lg z-50">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            <Link to="/" className="text-red-600 block px-3 py-3 rounded-md font-bold" onClick={() => setIsMenuOpen(false)}>
              Home
            </Link>
            <Link to="/predictions" className="text-gray-800 hover:bg-red-50 hover:text-red-600 block px-3 py-3 rounded-md font-bold" onClick={() => setIsMenuOpen(false)}>
              Predictions
            </Link>
            <Link to="/casino" className="text-gray-800 hover:bg-red-50 hover:text-red-600 block px-3 py-3 rounded-md font-bold" onClick={() => setIsMenuOpen(false)}>
              Casino
            </Link>
            <Link to="/dashboard" className="text-gray-800 hover:bg-red-50 hover:text-red-600 block px-3 py-3 rounded-md font-bold" onClick={() => setIsMenuOpen(false)}>
              Dashboard
            </Link>
            <Link to="/about" className="text-gray-800 hover:bg-red-50 hover:text-red-600 block px-3 py-3 rounded-md font-bold" onClick={() => setIsMenuOpen(false)}>
              About
            </Link>
            <button className="mt-4 w-full bg-red-600 text-white px-4 py-3 rounded-md flex items-center justify-center font-bold">
              <WalletIcon className="mr-2 h-5 w-5" />
              Connect Wallet
            </button>
          </div>
        </div>}
    </header>;
};
export default Header;