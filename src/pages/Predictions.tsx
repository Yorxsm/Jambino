import React, { useState } from 'react';
import { CheckCircleIcon } from 'lucide-react';
const races = [{
  id: 1,
  name: 'Monaco Grand Prix',
  date: 'May 15, 2023',
  image: 'https://images.unsplash.com/photo-1534254310135-8bfcb8a21468?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80'
}, {
  id: 2,
  name: 'British Grand Prix',
  date: 'June 2, 2023',
  image: 'https://images.unsplash.com/photo-1541480551145-2370a440d585?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80'
}, {
  id: 3,
  name: 'Italian Grand Prix',
  date: 'June 18, 2023',
  image: 'https://images.unsplash.com/photo-1617886322168-72b886573c5c?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80'
}];
const drivers = [{
  id: 1,
  name: 'Lewis Hamilton',
  team: 'Mercedes'
}, {
  id: 2,
  name: 'Max Verstappen',
  team: 'Red Bull'
}, {
  id: 3,
  name: 'Charles Leclerc',
  team: 'Ferrari'
}, {
  id: 4,
  name: 'Lando Norris',
  team: 'McLaren'
}, {
  id: 5,
  name: 'Sergio Perez',
  team: 'Red Bull'
}, {
  id: 6,
  name: 'Carlos Sainz',
  team: 'Ferrari'
}];
const Predictions = () => {
  const [selectedRace, setSelectedRace] = useState(races[0]);
  const [predictions, setPredictions] = useState({
    winner: '',
    podium: [],
    fastestLap: '',
    weather: 'sunny',
    safetyCarDeployment: 'no'
  });
  const [submitted, setSubmitted] = useState(false);
  const handlePredictionChange = (field, value) => {
    setPredictions({
      ...predictions,
      [field]: value
    });
  };
  const handlePodiumSelection = driverId => {
    if (predictions.podium.includes(driverId)) {
      setPredictions({
        ...predictions,
        podium: predictions.podium.filter(id => id !== driverId)
      });
    } else if (predictions.podium.length < 3) {
      setPredictions({
        ...predictions,
        podium: [...predictions.podium, driverId]
      });
    }
  };
  const handleSubmit = e => {
    e.preventDefault();
    setSubmitted(true);
    // Here would be the logic to submit predictions
    setTimeout(() => {
      setSubmitted(false);
      setPredictions({
        winner: '',
        podium: [],
        fastestLap: '',
        weather: 'sunny',
        safetyCarDeployment: 'no'
      });
    }, 3000);
  };
  return <div className="bg-gray-50 min-h-screen w-full">
      <div className="max-w-7xl mx-auto py-6 px-4 sm:py-8 sm:px-6 lg:px-8">
        <div className="text-center">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-gray-900">
            Make Your Predictions
          </h1>
          <p className="mt-2 max-w-2xl mx-auto text-base sm:text-lg text-gray-500">
            Predict race outcomes and win JAMBO tokens if you're right!
          </p>
        </div>
        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3">
          {races.map(race => <div key={race.id} className={`relative rounded-lg overflow-hidden shadow-md cursor-pointer transition-all ${selectedRace.id === race.id ? 'ring-4 ring-red-500' : 'hover:shadow-lg'}`} onClick={() => setSelectedRace(race)}>
              <img src={race.image} alt={race.name} className="w-full h-36 sm:h-48 object-cover" />
              <div className="p-4 bg-white">
                <h3 className="text-lg font-bold text-gray-900">{race.name}</h3>
                <p className="text-sm text-gray-500">{race.date}</p>
              </div>
              {selectedRace.id === race.id && <div className="absolute top-2 right-2 bg-red-500 rounded-full p-1">
                  <CheckCircleIcon className="h-5 w-5 text-white" />
                </div>}
            </div>)}
        </div>
        {submitted ? <div className="mt-8 bg-green-50 border border-green-200 rounded-md p-6 text-center">
            <CheckCircleIcon className="mx-auto h-12 w-12 text-green-500" />
            <h3 className="mt-3 text-lg font-medium text-green-800">
              Prediction Submitted!
            </h3>
            <p className="mt-2 text-sm text-green-700">
              Your prediction for the {selectedRace.name} has been submitted
              successfully.
            </p>
          </div> : <form onSubmit={handleSubmit} className="mt-8 bg-white shadow rounded-lg p-4 sm:p-6">
            <h2 className="text-xl font-bold text-gray-900 mb-6">
              {selectedRace.name} Predictions
            </h2>
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Race Winner
                </label>
                <select value={predictions.winner} onChange={e => handlePredictionChange('winner', e.target.value)} className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-red-500 focus:border-red-500 sm:text-sm rounded-md" required>
                  <option value="">Select a driver</option>
                  {drivers.map(driver => <option key={driver.id} value={driver.id}>
                      {driver.name} - {driver.team}
                    </option>)}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Podium Finishers (Select 3)
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
                  {drivers.map(driver => <div key={driver.id} className={`relative flex items-center p-3 border rounded-md cursor-pointer ${predictions.podium.includes(driver.id) ? 'bg-red-50 border-red-500' : 'border-gray-300 hover:bg-gray-50'}`} onClick={() => handlePodiumSelection(driver.id)}>
                      <div className="flex items-center">
                        <div className="text-sm">
                          <p className="font-medium text-gray-900">
                            {driver.name}
                          </p>
                          <p className="text-gray-500">{driver.team}</p>
                        </div>
                      </div>
                      {predictions.podium.includes(driver.id) && <div className="absolute top-2 right-2 text-red-500">
                          <CheckCircleIcon className="h-5 w-5" />
                        </div>}
                    </div>)}
                </div>
                {predictions.podium.length !== 3 && <p className="mt-2 text-sm text-red-600">
                    Please select exactly 3 drivers
                  </p>}
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Fastest Lap
                </label>
                <select value={predictions.fastestLap} onChange={e => handlePredictionChange('fastestLap', e.target.value)} className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-red-500 focus:border-red-500 sm:text-sm rounded-md" required>
                  <option value="">Select a driver</option>
                  {drivers.map(driver => <option key={driver.id} value={driver.id}>
                      {driver.name} - {driver.team}
                    </option>)}
                </select>
              </div>
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Weather Conditions
                  </label>
                  <select value={predictions.weather} onChange={e => handlePredictionChange('weather', e.target.value)} className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-red-500 focus:border-red-500 sm:text-sm rounded-md">
                    <option value="sunny">Sunny</option>
                    <option value="cloudy">Cloudy</option>
                    <option value="rainy">Rainy</option>
                    <option value="mixed">Mixed Conditions</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Safety Car Deployment
                  </label>
                  <select value={predictions.safetyCarDeployment} onChange={e => handlePredictionChange('safetyCarDeployment', e.target.value)} className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-red-500 focus:border-red-500 sm:text-sm rounded-md">
                    <option value="yes">Yes</option>
                    <option value="no">No</option>
                  </select>
                </div>
              </div>
            </div>
            <div className="mt-8">
              <button type="submit" className="w-full inline-flex justify-center py-3 px-6 border border-transparent shadow-sm text-base font-medium rounded-md text-white bg-red-600 hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500" disabled={predictions.podium.length !== 3 || !predictions.winner || !predictions.fastestLap}>
                Submit Prediction
              </button>
              <p className="mt-2 text-sm text-gray-500 text-center">
                Costs 5,000 JAMBO tokens to submit a prediction
              </p>
            </div>
          </form>}
      </div>
    </div>;
};
export default Predictions;