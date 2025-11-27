import React from 'react';
import "../style/StatsPage.css"
import TurnoverGrowthGraph from './TurnoverGrowthGraph';
import CompanyCircleChart from './CompanyCircleChart';

const StatsPage = () => {
  return (
    <section className="statePage">
      <h2>Company Financial Growth</h2>
      <div className="chart-container">
        <TurnoverGrowthGraph />
        <CompanyCircleChart />
      </div>
    </section>
  );
};

export default StatsPage;
