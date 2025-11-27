import React from 'react';
import { Pie } from 'react-chartjs-2';
import '../style/CompanyGrowthPie.css';
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
  Title,
} from 'chart.js';

ChartJS.register(ArcElement, Tooltip, Legend, Title);

const CompanyGrowthPie = () => {
  const data = {
    labels: [
      '2011', '2012', '2013', '2014', '2015', '2016', '2017',
      '2018', '2019', '2020', '2021', '2022', '2023', '2024',
    ],
    datasets: [
      {
        label: 'Turnover (in ₹ Cr)',
        data: [
          6.77, 7.99, 9.43, 11.13, 13.13, 15.50, 18.29,
          21.58, 25.47, 30.06, 35.47, 41.86, 49.39, 60.00,
        ],
        backgroundColor: [
          '#006A4E', '#1C7F5D', '#2C9D6F', '#3DBD82', '#50DB96',
          '#64F9AB', '#7CF7C0', '#96F3D5', '#B1F0E9', '#CCF2F5',
          '#E6F9FC', '#F2FCFF', '#B9DFD1', '#A0C3B1',
        ],
        borderColor: '#fff',
        borderWidth: 1,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      title: {
        display: true,
        text: 'Turnover Distribution (2011 - 2024)',
        color: '#006A4E',
        font: {
          size: 20,
          weight: 'bold',
        },
        padding: {
          top: 10,
          bottom: 20,
        },
      },
      legend: {
        position: 'bottom', // consistent across all screens
        labels: {
          color: '#333',
          font: {
            size: 12,
            weight: '500',
          },
        },
      },
      tooltip: {
        callbacks: {
          label: (context) => `₹ ${context.raw.toFixed(2)} Cr`,
        },
      },
    },
  };

  return (
    <div className="pieChartContainer">
      <div className="pieChartCanvas">
        <Pie data={data} options={options} />
      </div>
    </div>
  );
};

export default CompanyGrowthPie;
