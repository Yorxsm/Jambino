import React from 'react';
import { CarIcon, UserIcon, CoinsIcon, TrophyIcon } from 'lucide-react';
const About = () => {
  return <div className="bg-white w-full">
      <div className="relative bg-red-600 py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative">
            <h1 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-5xl">
              About Jambo-1
            </h1>
            <p className="mt-4 text-lg text-red-100 max-w-3xl">
              A blockchain racing strategy game on NEAR Protocol where you're
              the team boss, not the driver.
            </p>
          </div>
        </div>
      </div>
      <div className="max-w-7xl mx-auto py-10 px-4 sm:py-16 sm:px-6 lg:py-20 lg:px-8">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-900">
            How Jambo-1 Works
          </h2>
          <p className="mt-4 text-base sm:text-lg text-gray-500">
            J-1 is a blockchain racing strategy game that plays like F1 Clash:
            build your team, manage resources, and make pre-race choices that
            decide the outcome.
          </p>
        </div>
        <div className="mt-10 sm:mt-16">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <div className="bg-gray-50 p-5 sm:p-6 rounded-lg">
              <div className="flex items-center">
                <div className="flex-shrink-0">
                  <div className="flex items-center justify-center h-10 w-10 sm:h-12 sm:w-12 rounded-md bg-red-600 text-white">
                    <CarIcon className="h-5 w-5 sm:h-6 sm:w-6" />
                  </div>
                </div>
                <div className="ml-4">
                  <h3 className="text-lg font-medium text-gray-900">
                    Team Setup
                  </h3>
                </div>
              </div>
              <div className="mt-4">
                <ul className="space-y-2 text-gray-700 text-sm sm:text-base">
                  <li className="flex items-start">
                    <span className="text-red-600 font-bold mr-2">•</span>
                    <span>1 wallet = 1 team = 1 car + 1 driver</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-red-600 font-bold mr-2">•</span>
                    <span>
                      Cars = native NFTs with different rarity levels
                      determining speed
                    </span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-red-600 font-bold mr-2">•</span>
                    <span>
                      Drivers = NFTs with 15 attributes including
                      aggressiveness, tyre use, and weather adaptability
                    </span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-red-600 font-bold mr-2">•</span>
                    <span>
                      Each team's performance is determined by the combination
                      of car and driver attributes
                    </span>
                  </li>
                </ul>
              </div>
            </div>
            <div className="bg-gray-50 p-5 sm:p-6 rounded-lg">
              <div className="flex items-center">
                <div className="flex-shrink-0">
                  <div className="flex items-center justify-center h-10 w-10 sm:h-12 sm:w-12 rounded-md bg-red-600 text-white">
                    <UserIcon className="h-5 w-5 sm:h-6 sm:w-6" />
                  </div>
                </div>
                <div className="ml-4">
                  <h3 className="text-lg font-medium text-gray-900">
                    Race Preparation
                  </h3>
                </div>
              </div>
              <div className="mt-4">
                <ul className="space-y-2 text-gray-700 text-sm sm:text-base">
                  <li className="flex items-start">
                    <span className="text-red-600 font-bold mr-2">•</span>
                    <span>Buy tires for 2,000 JAMBO</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-red-600 font-bold mr-2">•</span>
                    <span>Refuel your car for 3,000 JAMBO</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-red-600 font-bold mr-2">•</span>
                    <span>Pay entry fee of 1,000 JAMBO</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-red-600 font-bold mr-2">•</span>
                    <span>
                      Choose your strategy: tire/weather choice, refills,
                      defensive posture, and driver setup
                    </span>
                  </li>
                </ul>
              </div>
            </div>
            <div className="bg-gray-50 p-5 sm:p-6 rounded-lg">
              <div className="flex items-center">
                <div className="flex-shrink-0">
                  <div className="flex items-center justify-center h-10 w-10 sm:h-12 sm:w-12 rounded-md bg-red-600 text-white">
                    <TrophyIcon className="h-5 w-5 sm:h-6 sm:w-6" />
                  </div>
                </div>
                <div className="ml-4">
                  <h3 className="text-lg font-medium text-gray-900">Races</h3>
                </div>
              </div>
              <div className="mt-4">
                <ul className="space-y-2 text-gray-700 text-sm sm:text-base">
                  <li className="flex items-start">
                    <span className="text-red-600 font-bold mr-2">•</span>
                    <span>12 laps per race</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-red-600 font-bold mr-2">•</span>
                    <span>
                      Starting grid determined by car speed (rarity) + driver
                      rarity
                    </span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-red-600 font-bold mr-2">•</span>
                    <span>
                      Positions reshuffle 3x per lap using driver attributes,
                      tire choice, and randomness
                    </span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-red-600 font-bold mr-2">•</span>
                    <span>
                      Race rewards: 1st = JAMBO + Gold Trophy NFT, 2nd = JAMBO +
                      Silver Trophy NFT, 3rd = JAMBO + Bronze Trophy NFT
                    </span>
                  </li>
                </ul>
              </div>
            </div>
            <div className="bg-gray-50 p-5 sm:p-6 rounded-lg">
              <div className="flex items-center">
                <div className="flex-shrink-0">
                  <div className="flex items-center justify-center h-10 w-10 sm:h-12 sm:w-12 rounded-md bg-red-600 text-white">
                    <CoinsIcon className="h-5 w-5 sm:h-6 sm:w-6" />
                  </div>
                </div>
                <div className="ml-4">
                  <h3 className="text-lg font-medium text-gray-900">
                    Championship Season
                  </h3>
                </div>
              </div>
              <div className="mt-4">
                <ul className="space-y-2 text-gray-700 text-sm sm:text-base">
                  <li className="flex items-start">
                    <span className="text-red-600 font-bold mr-2">•</span>
                    <span>21 Grand Prix per season</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-red-600 font-bold mr-2">•</span>
                    <span>Swap cars/drivers mid-season to evolve strategy</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-red-600 font-bold mr-2">•</span>
                    <span>
                      End-of-season = huge JAMBO prizes + special awards (even
                      for consistent grinders or "last place kings")
                    </span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-red-600 font-bold mr-2">•</span>
                    <span>Community sponsors add bonus rewards</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
        <div className="mt-12 bg-red-50 p-6 sm:p-8 rounded-lg">
          <div className="text-center">
            <h3 className="text-xl sm:text-2xl font-bold text-gray-900">
              Weekly Casino
            </h3>
            <p className="mt-4 text-base sm:text-lg text-gray-600">
              Every week, players can buy tickets for 10,000 JAMBO each to enter
              our weekly lottery. One lucky winner will be selected every
              Saturday to win the entire pot!
            </p>
            <div className="mt-6">
              <a href="/casino" className="inline-flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-md shadow-sm text-white bg-red-600 hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500">
                Join the Casino
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>;
};
export default About;