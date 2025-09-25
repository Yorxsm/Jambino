import React from 'react';
import { Link } from 'react-router-dom';
const Footer = () => {
  return <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center">
              <img className="h-12 w-12 mr-3 rounded-md" src="/logo.png" alt="Jambino Logo" />
              <span className="text-2xl font-bold">Jambino</span>
            </div>
            <p className="mt-2 text-sm text-gray-300">
              Blockchain racing strategy game on NEAR Protocol
            </p>
          </div>
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider">Game</h3>
            <ul className="mt-4 space-y-2">
              <li>
                <Link to="/about" className="text-gray-300 hover:text-white">
                  How It Works
                </Link>
              </li>
              <li>
                <Link to="/predictions" className="text-gray-300 hover:text-white">
                  Make Predictions
                </Link>
              </li>
              <li>
                <Link to="/casino" className="text-gray-300 hover:text-white">
                  Weekly Casino
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider">
              Resources
            </h3>
            <ul className="mt-4 space-y-2">
              <li>
                <a href="#" className="text-gray-300 hover:text-white">
                  Whitepaper
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-300 hover:text-white">
                  Documentation
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-300 hover:text-white">
                  NEAR Protocol
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider">
              Connect
            </h3>
            <ul className="mt-4 space-y-2">
              <li>
                <a href="https://x.com/jamboonnear" className="text-gray-300 hover:text-white">
                  Twitter
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-300 hover:text-white">
                  Discord
                </a>
              </li>
              <li>
                <a href="https://t.me/jambo_NEAR" className="text-gray-300 hover:text-white">
                  Telegram
                </a>
              </li>
            </ul>
          </div>
        </div>
        <div className="mt-8 border-t border-gray-700 pt-8 md:flex md:items-center md:justify-between">
          <div className="flex space-x-6 md:order-2">
            <p className="text-gray-400 text-sm">Powered by NEAR Protocol</p>
          </div>
          <p className="mt-8 text-base text-gray-400 md:mt-0 md:order-1">
            &copy; {new Date().getFullYear()} Jambino. All rights reserved.
          </p>
        </div>
      </div>
    </footer>;
};
export default Footer;