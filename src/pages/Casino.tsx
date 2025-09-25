import React, { useState } from 'react';
import { CoinsIcon, CalendarIcon, TicketIcon, TrophyIcon, UsersIcon } from 'lucide-react';
const Casino = () => {
  const [ticketCount, setTicketCount] = useState(1);
  const [purchased, setPurchased] = useState(false);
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
  const handlePurchase = () => {
    setPurchased(true);
    // Here would be the logic to purchase tickets
    setTimeout(() => {
      setPurchased(false);
      setTicketCount(1);
    }, 3000);
  };
  return <div className="bg-gray-50 min-h-screen w-full">
      <div className="max-w-7xl mx-auto py-6 px-4 sm:py-8 sm:px-6 lg:px-8">
        <div className="text-center">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-gray-900">
            Weekly Casino Draw
          </h1>
          <p className="mt-2 max-w-2xl mx-auto text-base sm:text-lg text-gray-500">
            Buy tickets for 10k JAMBO each and get a chance to win big every
            Saturday!
          </p>
        </div>
        <div className="mt-8 bg-white shadow-xl rounded-lg overflow-hidden">
          <div className="bg-red-600 px-4 py-6 sm:px-6 sm:py-8 text-white">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
              <div className="mb-4 sm:mb-0">
                <h2 className="text-xl sm:text-2xl font-bold">
                  This Week's Jackpot
                </h2>
                <div className="mt-2 flex items-center">
                  <CoinsIcon className="h-5 w-5 sm:h-6 sm:w-6 text-yellow-400 mr-2" />
                  <span className="text-2xl sm:text-3xl font-extrabold">
                    000,000 JAMBO
                  </span>
                </div>
              </div>
              <div>
                <div className="text-white flex items-center">
                  <CalendarIcon className="h-5 w-5 mr-2" />
                  {/* <span>Draw Date: {getNextSaturday()}</span> */}
                  <span>Draw Date: Jamboon</span>
                </div>
                <div className="text-white mt-2 flex items-center">
                  <UsersIcon className="h-5 w-5 mr-2" />
                  <span>Participants: Jamboon</span>
                </div>
              </div>
            </div>
          </div>
          <div className="px-4 py-6 sm:px-6 sm:py-8">
            <div className="bg-gray-50 p-4 sm:p-6 rounded-lg mb-6 sm:mb-8">
              <h3 className="text-lg font-medium text-gray-900">
                How It Works
              </h3>
              <ul className="mt-4 space-y-3">
                <li className="flex items-start">
                  <TicketIcon className="h-5 w-5 text-red-500 mr-3 mt-0.5" />
                  <span>Buy tickets for 10,000 JAMBO each</span>
                </li>
                <li className="flex items-start">
                  <CalendarIcon className="h-5 w-5 text-red-500 mr-3 mt-0.5" />
                  <span>Drawing happens every Saturday at 8:00 PM UTC</span>
                </li>
                <li className="flex items-start">
                  <TrophyIcon className="h-5 w-5 text-red-500 mr-3 mt-0.5" />
                  <span>One winner takes the entire pot</span>
                </li>
                <li className="flex items-start">
                  <CoinsIcon className="h-5 w-5 text-red-500 mr-3 mt-0.5" />
                  <span>
                    The more tickets you buy, the higher your chances of winning
                  </span>
                </li>
              </ul>
            </div>
            {purchased ? <div className="bg-green-50 border border-green-200 rounded-md p-6 text-center">
                <TicketIcon className="mx-auto h-10 w-10 sm:h-12 sm:w-12 text-green-500" />
                <h3 className="mt-3 text-lg font-medium text-green-800">
                  Tickets Purchased!
                </h3>
                <p className="mt-2 text-sm text-green-700">
                  You have successfully purchased {ticketCount} ticket
                  {ticketCount > 1 ? 's' : ''}. Good luck in the draw!
                </p>
              </div> : <div>
                <h3 className="text-lg font-medium text-gray-900 mb-4">
                  Buy Tickets
                </h3>
                <div className="flex items-center justify-between p-4 border rounded-md mb-6">
                  <div className="flex items-center">
                    <TicketIcon className="h-5 w-5 sm:h-6 sm:w-6 text-red-500 mr-3" />
                    <span className="text-base sm:text-lg font-medium">
                      Tickets
                    </span>
                  </div>
                  <div className="flex items-center">
                    <button onClick={() => setTicketCount(Math.max(1, ticketCount - 1))} className="bg-gray-200 text-gray-700 h-8 w-8 rounded-full flex items-center justify-center" disabled={ticketCount <= 1}>
                      -
                    </button>
                    <span className="mx-4 text-lg font-medium">
                      {ticketCount}
                    </span>
                    <button onClick={() => setTicketCount(ticketCount + 1)} className="bg-gray-200 text-gray-700 h-8 w-8 rounded-full flex items-center justify-center">
                      +
                    </button>
                  </div>
                </div>
                <div className="bg-gray-50 p-4 rounded-md mb-6">
                  <div className="flex justify-between items-center">
                    <span className="text-gray-700">Price per ticket:</span>
                    <span className="font-medium">10,000 JAMBO</span>
                  </div>
                  <div className="flex justify-between items-center mt-2">
                    <span className="text-gray-700">Number of tickets:</span>
                    <span className="font-medium">{ticketCount}</span>
                  </div>
                  <div className="border-t border-gray-200 my-3"></div>
                  <div className="flex justify-between items-center font-bold">
                    <span>Total:</span>
                    <span>{(10000 * ticketCount).toLocaleString()} JAMBO</span>
                  </div>
                </div>
                <button className="w-full bg-red-600 text-white py-3 px-4 rounded-md hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2">
                  Purchase Tickets
                </button>
              </div>}
          </div>
          {/* <div className="bg-gray-50 px-4 py-4 sm:px-6 border-t border-gray-200">
            <h3 className="text-sm font-medium text-gray-500">
              Previous Winners
            </h3>
            <ul className="mt-3 divide-y divide-gray-200">
              <li className="py-3 flex justify-between">
                <div className="flex items-center">
                  <TrophyIcon className="h-5 w-5 text-yellow-500 mr-2" />
                  <span className="text-gray-900">0x8f...3e4d</span>
                </div>
                <div className="text-gray-700">210,000 JAMBO</div>
              </li>
              <li className="py-3 flex justify-between">
                <div className="flex items-center">
                  <TrophyIcon className="h-5 w-5 text-yellow-500 mr-2" />
                  <span className="text-gray-900">0x3a...7b2c</span>
                </div>
                <div className="text-gray-700">180,000 JAMBO</div>
              </li>
              <li className="py-3 flex justify-between">
                <div className="flex items-center">
                  <TrophyIcon className="h-5 w-5 text-yellow-500 mr-2" />
                  <span className="text-gray-900">0xc4...9f1a</span>
                </div>
                <div className="text-gray-700">240,000 JAMBO</div>
              </li>
            </ul>
          </div> */}
        </div>
      </div>
    </div>;
};
export default Casino;