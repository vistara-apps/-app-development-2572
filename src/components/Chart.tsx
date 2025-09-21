import React from 'react'
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js'
import { Line, Bar, Doughnut } from 'react-chartjs-2'

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend
)

interface ChartProps {
  type: 'line' | 'bar' | 'doughnut'
}

export function Chart({ type }: ChartProps) {
  const commonOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        labels: {
          color: 'hsl(220, 15%, 70%)',
        },
      },
    },
    scales: type !== 'doughnut' ? {
      x: {
        ticks: {
          color: 'hsl(220, 15%, 70%)',
        },
        grid: {
          color: 'hsl(220, 15%, 20%)',
        },
      },
      y: {
        ticks: {
          color: 'hsl(220, 15%, 70%)',
        },
        grid: {
          color: 'hsl(220, 15%, 20%)',
        },
      },
    } : undefined,
  }

  const lineData = {
    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
    datasets: [
      {
        label: 'Active Users',
        data: [1800000, 1950000, 2100000, 2200000, 2350000, 2400000],
        borderColor: 'hsl(260, 98%, 60%)',
        backgroundColor: 'hsla(260, 98%, 60%, 0.1)',
        tension: 0.4,
        fill: true,
      },
    ],
  }

  const barData = {
    labels: ['Dashboard', 'Analytics', 'Reports', 'Settings', 'API'],
    datasets: [
      {
        label: 'Usage %',
        data: [85, 68, 45, 32, 28],
        backgroundColor: [
          'hsl(260, 98%, 60%)',
          'hsl(220, 98%, 50%)',
          'hsl(200, 98%, 50%)',
          'hsl(180, 98%, 50%)',
          'hsl(160, 98%, 50%)',
        ],
      },
    ],
  }

  const doughnutData = {
    labels: ['Subscriptions', 'One-time', 'Enterprise', 'Freemium'],
    datasets: [
      {
        data: [45, 25, 20, 10],
        backgroundColor: [
          'hsl(260, 98%, 60%)',
          'hsl(220, 98%, 50%)',
          'hsl(200, 98%, 50%)',
          'hsl(180, 98%, 50%)',
        ],
        borderWidth: 0,
      },
    ],
  }

  return (
    <div className="chart-container">
      {type === 'line' && <Line data={lineData} options={commonOptions} />}
      {type === 'bar' && <Bar data={barData} options={commonOptions} />}
      {type === 'doughnut' && <Doughnut data={doughnutData} options={commonOptions} />}
    </div>
  )
}