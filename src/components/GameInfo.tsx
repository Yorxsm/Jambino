import React from 'react';
import { UserIcon, CarIcon, TrophyIcon, CoinsIcon } from 'lucide-react';
const GameInfo = () => {
  return <div className="py-12 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="lg:text-center">
          <h2 className="text-base text-red-600 font-semibold tracking-wide uppercase">
            How It Works
          </h2>
          <p className="mt-2 text-3xl leading-8 font-extrabold tracking-tight text-gray-900 sm:text-4xl">
            Jambo-1 Strategy Game
          </p>
          <p className="mt-4 max-w-2xl text-xl text-gray-500 lg:mx-auto">
            A blockchain racing strategy game on NEAR Protocol where you're the
            team boss, not the driver.
          </p>
        </div>
        <div className="mt-10">
          <dl className="space-y-10 md:space-y-0 md:grid md:grid-cols-2 md:gap-x-8 md:gap-y-10">
            <div className="relative">
              <dt>
                <div className="absolute flex items-center justify-center h-12 w-12 rounded-md bg-red-600 text-white">
                  <UserIcon className="h-6 w-6" />
                </div>
                <p className="ml-16 text-lg leading-6 font-medium text-gray-900">
                  Team Setup
                </p>
              </dt>
              <dd className="mt-2 ml-16 text-base text-gray-500">
                <ul className="list-disc pl-5 space-y-1">
                  <li>1 wallet = 1 team = 1 car + 1 driver</li>
                  <li>Cars = native NFTs (rarity = speed)</li>
                  <li>
                    Drivers = NFTs with 15 attributes (aggressiveness, tyre use,
                    etc.)
                  </li>
                </ul>
              </dd>
            </div>
            <div className="relative">
              <dt>
                <div className="absolute flex items-center justify-center h-12 w-12 rounded-md bg-red-600 text-white">
                  <CarIcon className="h-6 w-6" />
                </div>
                <p className="ml-16 text-lg leading-6 font-medium text-gray-900">
                  Race Prep
                </p>
              </dt>
              <dd className="mt-2 ml-16 text-base text-gray-500">
                <ul className="list-disc pl-5 space-y-1">
                  <li>
                    Buy tires (2k JAMBO), refuel (3k JAMBO), entry fee (1k
                    JAMBO)
                  </li>
                  <li>
                    Strategy includes: tire/weather choice, refills, defensive
                    posture, and driver setup
                  </li>
                </ul>
              </dd>
            </div>
            <div className="relative">
              <dt>
                <div className="absolute flex items-center justify-center h-12 w-12 rounded-md bg-red-600 text-white">
                  <TrophyIcon className="h-6 w-6" />
                </div>
                <p className="ml-16 text-lg leading-6 font-medium text-gray-900">
                  Races
                </p>
              </dt>
              <dd className="mt-2 ml-16 text-base text-gray-500">
                <ul className="list-disc pl-5 space-y-1">
                  <li>12 laps per race</li>
                  <li>Starting grid = car speed (rarity) + driver rarity</li>
                  <li>
                    Positions reshuffle 3x per lap using driver attributes
                  </li>
                  <li>
                    Rewards for fastest driver, lap leader, and podium finishers
                  </li>
                </ul>
              </dd>
            </div>
            <div className="relative">
              <dt>
                <div className="absolute flex items-center justify-center h-12 w-12 rounded-md bg-red-600 text-white">
                  <CoinsIcon className="h-6 w-6" />
                </div>
                <p className="ml-16 text-lg leading-6 font-medium text-gray-900">
                  Championship Season
                </p>
              </dt>
              <dd className="mt-2 ml-16 text-base text-gray-500">
                <ul className="list-disc pl-5 space-y-1">
                  <li>21 Grand Prix per season</li>
                  <li>Swap cars/drivers mid-season to evolve strategy</li>
                  <li>End-of-season = huge JAMBO prizes + special awards</li>
                  <li>Community sponsors add bonus rewards</li>
                </ul>
              </dd>
            </div>
          </dl>
        </div>
      </div>
    </div>;
};
export default GameInfo;