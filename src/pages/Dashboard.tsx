import React, { useState } from 'react';
import { CoinsIcon, TrophyIcon, CarIcon, UserIcon, BarChartIcon, ClockIcon, TicketIcon, WalletIcon } from 'lucide-react';
const Dashboard = () => {
  const [connected, setConnected] = useState(false);
  return <div className="bg-gray-50 min-h-screen w-full">
      <div className="max-w-7xl mx-auto py-6 px-4 sm:py-8 sm:px-6 lg:px-8">
        <h1 className="text-2xl sm:text-3xl font-extrabold text-gray-900">
          Dashboard
        </h1>
        {!connected ? <div className="mt-6 bg-white shadow rounded-lg p-6 text-center">
            <div className="mx-auto w-16 h-16 rounded-full bg-red-100 flex items-center justify-center">
              <WalletIcon className="h-8 w-8 text-red-600" />
            </div>
            <h2 className="mt-4 text-xl font-semibold text-gray-900">
              Connect Your Wallet
            </h2>
            <p className="mt-2 text-gray-500">
              Connect your NEAR wallet to access your J-1 dashboard
            </p>
            <button onClick={() => setConnected(true)} className="mt-6 inline-flex items-center px-4 py-2 border border-transparent text-base font-medium rounded-md shadow-sm text-white bg-red-600 hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500">
              Connect Wallet
            </button>
          </div> : <>
            <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <div className="bg-white overflow-hidden shadow rounded-lg">
                <div className="p-5">
                  <div className="flex items-center">
                    <div className="flex-shrink-0">
                      <CoinsIcon className="h-6 w-6 text-red-600" />
                    </div>
                    <div className="ml-5 w-0 flex-1">
                      <dl>
                        <dt className="text-sm font-medium text-gray-500 truncate">
                          JAMBO Balance
                        </dt>
                        <dd>
                          <div className="text-lg font-medium text-gray-900">
                            45,000
                          </div>
                        </dd>
                      </dl>
                    </div>
                  </div>
                </div>
              </div>
              <div className="bg-white overflow-hidden shadow rounded-lg">
                <div className="p-5">
                  <div className="flex items-center">
                    <div className="flex-shrink-0">
                      <TrophyIcon className="h-6 w-6 text-yellow-500" />
                    </div>
                    <div className="ml-5 w-0 flex-1">
                      <dl>
                        <dt className="text-sm font-medium text-gray-500 truncate">
                          Trophies
                        </dt>
                        <dd>
                          <div className="text-lg font-medium text-gray-900">
                            3
                          </div>
                        </dd>
                      </dl>
                    </div>
                  </div>
                </div>
              </div>
              <div className="bg-white overflow-hidden shadow rounded-lg">
                <div className="p-5">
                  <div className="flex items-center">
                    <div className="flex-shrink-0">
                      <BarChartIcon className="h-6 w-6 text-green-500" />
                    </div>
                    <div className="ml-5 w-0 flex-1">
                      <dl>
                        <dt className="text-sm font-medium text-gray-500 truncate">
                          Prediction Accuracy
                        </dt>
                        <dd>
                          <div className="text-lg font-medium text-gray-900">
                            72%
                          </div>
                        </dd>
                      </dl>
                    </div>
                  </div>
                </div>
              </div>
              <div className="bg-white overflow-hidden shadow rounded-lg">
                <div className="p-5">
                  <div className="flex items-center">
                    <div className="flex-shrink-0">
                      <ClockIcon className="h-6 w-6 text-blue-500" />
                    </div>
                    <div className="ml-5 w-0 flex-1">
                      <dl>
                        <dt className="text-sm font-medium text-gray-500 truncate">
                          Next Race
                        </dt>
                        <dd>
                          <div className="text-lg font-medium text-gray-900">
                            2 days
                          </div>
                        </dd>
                      </dl>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-2">
              <div className="bg-white shadow rounded-lg overflow-hidden">
                <div className="px-4 py-5 sm:px-6 bg-gray-50">
                  <h3 className="text-lg font-medium leading-6 text-gray-900">
                    Your Team
                  </h3>
                </div>
                <div className="px-4 py-5 sm:p-6">
                  <div className="flex items-center p-4 bg-gray-50 rounded-lg">
                    <div className="flex-shrink-0">
                      <CarIcon className="h-8 w-8 text-red-600" />
                    </div>
                    <div className="ml-4">
                      <h4 className="text-lg font-medium text-gray-900">
                        Red Dragon
                      </h4>
                      <p className="text-sm text-gray-500">
                        Legendary Car • Speed: 95/100
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center p-4 mt-4 bg-gray-50 rounded-lg">
                    <div className="flex-shrink-0">
                      <UserIcon className="h-8 w-8 text-blue-600" />
                    </div>
                    <div className="ml-4">
                      <h4 className="text-lg font-medium text-gray-900">
                        Max Thunder
                      </h4>
                      <p className="text-sm text-gray-500">
                        Epic Driver • Aggression: 87/100 • Weather: 92/100
                      </p>
                    </div>
                  </div>
                  <div className="mt-6">
                    <h4 className="text-sm font-medium text-gray-500 mb-3">
                      Driver Attributes
                    </h4>
                    <div className="space-y-3">
                      <div>
                        <div className="flex items-center justify-between">
                          <div className="text-sm font-medium text-gray-700">
                            Aggressiveness
                          </div>
                          <div className="text-sm font-medium text-gray-700">
                            87%
                          </div>
                        </div>
                        <div className="mt-1 w-full bg-gray-200 rounded-full h-2">
                          <div className="bg-red-600 h-2 rounded-full" style={{
                        width: '87%'
                      }}></div>
                        </div>
                      </div>
                      <div>
                        <div className="flex items-center justify-between">
                          <div className="text-sm font-medium text-gray-700">
                            Tire Management
                          </div>
                          <div className="text-sm font-medium text-gray-700">
                            76%
                          </div>
                        </div>
                        <div className="mt-1 w-full bg-gray-200 rounded-full h-2">
                          <div className="bg-red-600 h-2 rounded-full" style={{
                        width: '76%'
                      }}></div>
                        </div>
                      </div>
                      <div>
                        <div className="flex items-center justify-between">
                          <div className="text-sm font-medium text-gray-700">
                            Weather Adaptability
                          </div>
                          <div className="text-sm font-medium text-gray-700">
                            92%
                          </div>
                        </div>
                        <div className="mt-1 w-full bg-gray-200 rounded-full h-2">
                          <div className="bg-red-600 h-2 rounded-full" style={{
                        width: '92%'
                      }}></div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="bg-white shadow rounded-lg overflow-hidden">
                <div className="px-4 py-5 sm:px-6 bg-gray-50">
                  <h3 className="text-lg font-medium leading-6 text-gray-900">
                    Recent Activity
                  </h3>
                </div>
                <div className="px-4 py-5 sm:p-6">
                  <ul className="divide-y divide-gray-200">
                    <li className="py-3">
                      <div className="flex items-center space-x-3">
                        <div className="flex-shrink-0">
                          <CoinsIcon className="h-5 w-5 text-yellow-500" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium text-gray-900 truncate">
                            Won 5,000 JAMBO
                          </p>
                          <p className="text-xs text-gray-500">
                            Fastest lap prediction correct
                          </p>
                        </div>
                        <div className="text-xs text-gray-500">2 days ago</div>
                      </div>
                    </li>
                    <li className="py-3">
                      <div className="flex items-center space-x-3">
                        <div className="flex-shrink-0">
                          <TicketIcon className="h-5 w-5 text-red-500" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium text-gray-900 truncate">
                            Purchased 2 Casino Tickets
                          </p>
                          <p className="text-xs text-gray-500">
                            20,000 JAMBO spent
                          </p>
                        </div>
                        <div className="text-xs text-gray-500">3 days ago</div>
                      </div>
                    </li>
                    <li className="py-3">
                      <div className="flex items-center space-x-3">
                        <div className="flex-shrink-0">
                          <TrophyIcon className="h-5 w-5 text-yellow-500" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium text-gray-900 truncate">
                            Earned Bronze Trophy
                          </p>
                          <p className="text-xs text-gray-500">
                            Monaco Grand Prix - 3rd Place
                          </p>
                        </div>
                        <div className="text-xs text-gray-500">1 week ago</div>
                      </div>
                    </li>
                    <li className="py-3">
                      <div className="flex items-center space-x-3">
                        <div className="flex-shrink-0">
                          <CarIcon className="h-5 w-5 text-blue-500" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium text-gray-900 truncate">
                            Upgraded Car
                          </p>
                          <p className="text-xs text-gray-500">
                            +5 Speed, +3 Handling
                          </p>
                        </div>
                        <div className="text-xs text-gray-500">2 weeks ago</div>
                      </div>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </>}
      </div>
    </div>;
};
export default Dashboard;