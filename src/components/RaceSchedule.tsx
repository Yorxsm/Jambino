import React from 'react';
import { CalendarIcon, MapPinIcon } from 'lucide-react';
const races = [{
  id: 1,
  name: 'Reveal Soon',
  date: '-----',
  location: '-----',
  status: 'upcoming'
}, {
  id: 2,
  name: 'Reveal Soon',
  date: '-----',
  location: '-----',
  status: 'upcoming'
}, {
  id: 3,
  name: 'Reveal Soon',
  date: '-----',
  location: '-----',
  status: 'upcoming'
}, {
  name: 'Reveal Soon',
  date: '-----',
  location: '-----',
  status: 'upcoming'
}, {
  id: 5,
  name: 'Reveal Soon',
  date: '-----',
  location: '-----',
  status: 'upcoming'
}];
const RaceSchedule = () => {
  return <div className="py-12 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="lg:text-center mb-12">
          <h2 className="text-base text-red-600 font-semibold tracking-wide uppercase">
            Upcoming Races
          </h2>
          <p className="mt-2 text-3xl leading-8 font-extrabold tracking-tight text-gray-900 sm:text-4xl">
            Race Schedule
          </p>
          <p className="mt-4 max-w-2xl text-xl text-gray-500 lg:mx-auto">
            Make your predictions for these upcoming races and win JAMBO tokens
          </p>
        </div>
        <div className="bg-white shadow overflow-hidden rounded-md">
          <ul className="divide-y divide-gray-200">
            {races.map(race => <li key={race.id} className="px-6 py-4 hover:bg-gray-50">
                <div className="flex items-center justify-between">
                  <div className="flex items-center">
                    <div className="flex-shrink-0 h-12 w-12 flex items-center justify-center rounded-full bg-red-100 text-red-600">
                      <CalendarIcon className="h-6 w-6" />
                    </div>
                    <div className="ml-4">
                      <div className="text-lg font-medium text-gray-900">
                        {race.name}
                      </div>
                      <div className="flex items-center text-sm text-gray-500">
                        <MapPinIcon className="flex-shrink-0 mr-1.5 h-4 w-4 text-gray-400" />
                        {race.location}
                      </div>
                    </div>
                  </div>
                  <div>
                    <div className="text-sm font-medium text-gray-900">
                      {race.date}
                    </div>
                    <div className="mt-1">
                      <span className="px-2 py-1 text-xs font-medium rounded-full bg-green-100 text-green-800">
                        Open for predictions
                      </span>
                    </div>
                  </div>
                </div>
              </li>)}
          </ul>
        </div>
      </div>
    </div>;
};
export default RaceSchedule;