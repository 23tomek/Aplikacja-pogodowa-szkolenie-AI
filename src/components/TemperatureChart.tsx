import React from 'react';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler,
} from 'chart.js';
import { Line } from 'react-chartjs-2';
import { HourlyWeather } from '../types/weather';
import { formatTime, formatTemperature } from '../utils/weather';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler
);

interface TemperatureChartProps {
  hourlyData: HourlyWeather[];
  className?: string;
}

const TemperatureChart: React.FC<TemperatureChartProps> = ({
  hourlyData,
  className = "",
}) => {
  // Take first 24 hours
  const next24Hours = hourlyData.slice(0, 24);

  // Prepare data for chart
  const labels = next24Hours.map((hour, index) => 
    index === 0 ? 'Teraz' : formatTime(hour.dt)
  );

  const temperatures = next24Hours.map(hour => Math.round(hour.temp));
  const feelsLike = next24Hours.map(hour => Math.round(hour.feels_like));

  const data = {
    labels,
    datasets: [
      {
        label: 'Temperatura',
        data: temperatures,
        borderColor: '#2563EB',
        backgroundColor: 'rgba(37, 99, 235, 0.1)',
        borderWidth: 3,
        fill: true,
        tension: 0.4,
        pointRadius: 4,
        pointHoverRadius: 6,
        pointBackgroundColor: '#2563EB',
        pointBorderColor: '#ffffff',
        pointBorderWidth: 2,
      },
      {
        label: 'Temperatura odczuwalna',
        data: feelsLike,
        borderColor: '#F59E0B',
        backgroundColor: 'rgba(245, 158, 11, 0.1)',
        borderWidth: 2,
        fill: false,
        tension: 0.4,
        pointRadius: 3,
        pointHoverRadius: 5,
        pointBackgroundColor: '#F59E0B',
        pointBorderColor: '#ffffff',
        pointBorderWidth: 2,
        borderDash: [5, 5],
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    interaction: {
      intersect: false,
      mode: 'index' as const,
    },
    plugins: {
      legend: {
        position: 'top' as const,
        labels: {
          usePointStyle: true,
          padding: 20,
          font: {
            size: 12,
            family: 'Inter, system-ui, sans-serif',
          },
        },
      },
      tooltip: {
        backgroundColor: 'rgba(0, 0, 0, 0.8)',
        titleColor: '#ffffff',
        bodyColor: '#ffffff',
        borderColor: '#2563EB',
        borderWidth: 1,
        cornerRadius: 8,
        displayColors: true,
        callbacks: {
          label: function(context: any) {
            return `${context.dataset.label}: ${formatTemperature(context.parsed.y)}`;
          },
          afterLabel: function(context: any) {
            const hourIndex = context.dataIndex;
            const hour = next24Hours[hourIndex];
            if (hour) {
              return [
                `Wilgotność: ${hour.humidity}%`,
                `Opady: ${Math.round(hour.pop * 100)}%`,
                `Wiatr: ${Math.round(hour.wind_speed * 3.6)} km/h`,
              ];
            }
            return [];
          },
        },
      },
    },
    scales: {
      x: {
        grid: {
          display: false,
        },
        ticks: {
          maxTicksLimit: 8,
          font: {
            size: 11,
            family: 'Inter, system-ui, sans-serif',
          },
          color: '#6B7280',
        },
      },
      y: {
        beginAtZero: false,
        grid: {
          color: 'rgba(0, 0, 0, 0.05)',
        },
        ticks: {
          callback: function(value: any) {
            return `${value}°C`;
          },
          font: {
            size: 11,
            family: 'Inter, system-ui, sans-serif',
          },
          color: '#6B7280',
        },
      },
    },
    elements: {
      line: {
        borderCapStyle: 'round' as const,
        borderJoinStyle: 'round' as const,
      },
    },
  };

  return (
    <div className={`bg-white rounded-2xl shadow-lg overflow-hidden ${className}`}>
      <div className="p-6">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-xl font-bold text-gray-900">
            Wykres temperatury (24h)
          </h3>
          <div className="flex items-center space-x-4 text-sm">
            <div className="flex items-center">
              <div className="w-4 h-0.5 bg-primary mr-2"></div>
              <span className="text-gray-600">Temperatura</span>
            </div>
            <div className="flex items-center">
              <div className="w-4 h-0.5 bg-accent border-dashed border-t-2 border-accent mr-2"></div>
              <span className="text-gray-600">Odczuwalna</span>
            </div>
          </div>
        </div>

        <div className="relative h-80">
          <Line data={data} options={options} />
        </div>

        {/* Temperature range info */}
        <div className="mt-6 grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="text-center p-3 bg-blue-50 rounded-lg">
            <div className="text-sm text-blue-600 font-medium">Minimum</div>
            <div className="text-lg font-bold text-blue-800">
              {formatTemperature(Math.min(...temperatures))}
            </div>
          </div>
          <div className="text-center p-3 bg-red-50 rounded-lg">
            <div className="text-sm text-red-600 font-medium">Maximum</div>
            <div className="text-lg font-bold text-red-800">
              {formatTemperature(Math.max(...temperatures))}
            </div>
          </div>
          <div className="text-center p-3 bg-green-50 rounded-lg">
            <div className="text-sm text-green-600 font-medium">Średnia</div>
            <div className="text-lg font-bold text-green-800">
              {formatTemperature(Math.round(temperatures.reduce((a, b) => a + b, 0) / temperatures.length))}
            </div>
          </div>
          <div className="text-center p-3 bg-purple-50 rounded-lg">
            <div className="text-sm text-purple-600 font-medium">Różnica</div>
            <div className="text-lg font-bold text-purple-800">
              {Math.max(...temperatures) - Math.min(...temperatures)}°C
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TemperatureChart;
