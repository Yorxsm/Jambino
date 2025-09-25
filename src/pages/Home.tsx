import React from 'react';
import Hero from '../components/Hero';
import GameInfo from '../components/GameInfo';
import CasinoPromo from '../components/CasinoPromo';
import RaceSchedule from '../components/RaceSchedule';
const Home = () => {
  return <div className="bg-white w-full">
      <Hero />
      <GameInfo />
      <RaceSchedule />
      <CasinoPromo />
    </div>;
};
export default Home;