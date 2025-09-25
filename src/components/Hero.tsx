import React from 'react';
import { Link } from 'react-router-dom';
import { TrophyIcon, CoinsIcon } from 'lucide-react';
const Hero = () => {
  return <div className="relative bg-red-600 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="relative z-10 pb-8 bg-red-600 sm:pb-16 md:pb-20 lg:max-w-2xl lg:w-full lg:pb-28 xl:pb-32">
          <svg className="hidden lg:block absolute right-0 inset-y-0 h-full w-48 text-red-600 transform translate-x-1/2" fill="currentColor" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
            <polygon points="50,0 100,0 50,100 0,100" />
          </svg>
          <div className="pt-10 px-4 sm:px-6 sm:pt-16 lg:pt-8 xl:pt-16">
            <div className="text-center lg:text-left">
              <h1 className="text-3xl tracking-tight font-extrabold text-white sm:text-5xl md:text-6xl">
                <span className="block">Predict. Race.</span>
                <span className="block text-white">Win JAMBO.</span>
              </h1>
              <p className="mt-3 text-base text-white sm:mt-5 sm:text-lg sm:max-w-xl sm:mx-auto md:mt-5 md:text-xl lg:mx-0">
                J-1 is a blockchain racing strategy game where you're the team
                boss. Build your team, manage resources, and make pre-race
                choices that decide the outcome.
              </p>
              <div className="mt-5 sm:mt-8 flex flex-col sm:flex-row sm:justify-center lg:justify-start gap-3 sm:gap-0">
                <div className="rounded-md shadow">
                  <Link to="/predictions" className="w-full flex items-center justify-center px-8 py-3 border border-transparent text-base font-medium rounded-md text-red-600 bg-white hover:bg-gray-100 md:py-4 md:text-lg md:px-10">
                    Make Predictions
                  </Link>
                </div>
                <div className="sm:ml-3">
                  <Link to="/casino" className="w-full flex items-center justify-center px-8 py-3 border border-transparent text-base font-medium rounded-md text-white bg-red-700 hover:bg-red-800 md:py-4 md:text-lg md:px-10">
                    Weekly Casino
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="lg:absolute lg:inset-y-0 lg:right-0 lg:w-1/2">
        <img className="h-56 w-full object-cover sm:h-72 md:h-96 lg:w-full lg:h-full" src="/j1-driver.png" alt="Jambola 1 racing" />
      </div>
    </div>;
};
export default Hero;