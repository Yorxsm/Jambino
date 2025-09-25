import React from 'react';
import { Link } from 'react-router-dom';
import { CoinsIcon, CalendarIcon } from 'lucide-react';
const CasinoPromo = () => {
  // Calculate next Saturday
  const getNextSaturday = () => {
    const now = new Date();
    const dayOfWeek = now.getDay(); // 0 is Sunday, 6 is Saturday
    const daysUntilSaturday = dayOfWeek === 6 ? 7 : 6 - dayOfWeek;
    const nextSaturday = new Date(now);
    nextSaturday.setDate(now.getDate() + daysUntilSaturday);
    return nextSaturday.toLocaleDateString('en-US', {
      month: 'long',
      day: 'numeric',
      year: 'numeric'
    });
  };
  return <div className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto py-12 px-4 sm:py-16 sm:px-6 lg:py-24 lg:px-8">
        <div className="lg:flex lg:items-center lg:justify-between">
          <div className="space-y-4">
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white">
              <span className="block">Weekly Casino Draw</span>
              <span className="block text-red-500">One Winner Takes All</span>
            </h2>
            <p className="text-base sm:text-lg text-gray-300">
              Buy a ticket for 10k JAMBO and enter our weekly lottery. One lucky
              winner will be selected every Saturday.
            </p>
            <div className="flex items-center">
              <CalendarIcon className="h-5 w-5 text-red-500 mr-2" />
              <span className="text-lg font-bold">
                Next Draw: {getNextSaturday()}
              </span>
            </div>
            <div className="flex items-center">
              <CoinsIcon className="h-5 w-5 text-yellow-500 mr-2" />
              <span className="text-lg font-bold">
                Current Pot: 250,000 JAMBO
              </span>
            </div>
          </div>
          <div className="mt-8 lg:mt-0 lg:ml-8 flex justify-center">
            <div className="rounded-md shadow">
              <Link to="/casino" className="px-6 py-4 border border-transparent text-base font-medium rounded-md text-gray-900 bg-white hover:bg-gray-100 md:text-lg inline-block">
                Buy Ticket Now
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>;
};
export default CasinoPromo;