import React from 'react';
import { Bar } from 'react-chartjs-2';
import "../style/TurnoverGrothGraph.css"
import {
  Chart as ChartJS,
  BarElement,
  CategoryScale,
  LinearScale,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';

ChartJS.register(
  BarElement,
  CategoryScale,
  LinearScale,
  Title,
  Tooltip,
  Legend
);

const CompanyGrowthChart = () => {
  const data = {
    labels: [
      '2011', '2012', '2013', '2014', '2015', '2016', '2017',
      '2018', '2019', '2020', '2021', '2022', '2023', '2024'
    ],
    datasets: [
      {
        label: 'Turnover (₹ Cr)',
        data: [
          7.80, 8.85, 10.10, 11.76, 13.77, 16.18, 19.09,
          22.56, 26.38, 29.02, 32.21, 41.23, 50.30, 60.00
        ],
        backgroundColor: '#006A4E',
        borderRadius: 8,
        barThickness: window.innerWidth <= 420 ? 20 : 40,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'top',
        labels: {
          color: '#222',
          font: {
            weight: 'bold',
            size: 13,
          },
        },
      },
      title: {
        display: true,
        text: 'F Standard Yearly Turnover (2011 - 2024)',
        color: '#006A4E',
        font: {
          size: 24,
          weight: 'bold',
        },
        padding: {
          top: 10,
          bottom: 30,
        },
      },
    },
    scales: {
      x: {
        ticks: {
          color: '#444',
          font: {
            size: 12,
          },
        },
        grid: {
          display: false,
        },
        // 👇 add spacing between bars here
        barPercentage: 0.6,
        categoryPercentage: 0.6,
      },
      y: {
        beginAtZero: true,
        ticks: {
          color: '#444',
          callback: (value) => `₹${value} Cr`,
          font: {
            size: 12,
          },
        },
        grid: {
          color: '#eee',
          drawBorder: false,
        },
      },
    },
  };
  
  
  

  return (
    <div className="chartContainer">
      <Bar data={data} options={options} />
    </div>
  );

};

export default CompanyGrowthChart;
