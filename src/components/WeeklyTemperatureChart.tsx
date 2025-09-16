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
import { DailyWeather } from '../types/weather';
import { formatDate, formatTemperature, getWeatherIcon } from '../utils/weather';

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

interface WeeklyTemperatureChartProps {
  dailyData: DailyWeather[];
  className?: string;
}

const WeeklyTemperatureChart: React.FC<WeeklyTemperatureChartProps> = ({
  dailyData,
  className = "",
}) => {
  // Take first 7 days
  const weekData = dailyData.slice(0, 7);

  // Prepare data for chart
  const labels = weekData.map((day, index) => 
    index === 0 ? 'Dzisiaj' : formatDate(day.dt)
  );

  const maxTemps = weekData.map(day => Math.round(day.temp.max));
  const minTemps = weekData.map(day => Math.round(day.temp.min));
  const avgTemps = weekData.map(day => Math.round((day.temp.max + day.temp.min) / 2));

  const data = {
    labels,
    datasets: [
      {
        label: 'Temperatura maksymalna',
        data: maxTemps,
        borderColor: '#EF4444',
        backgroundColor: 'rgba(239, 68, 68, 0.1)',
        borderWidth: 3,
        fill: false,
        tension: 0.4,
        pointRadius: 5,
        pointHoverRadius: 7,
        pointBackgroundColor: '#EF4444',
        pointBorderColor: '#ffffff',
        pointBorderWidth: 2,
      },
      {
        label: 'Temperatura średnia',
        data: avgTemps,
        borderColor: '#F59E0B',
        backgroundColor: 'rgba(245, 158, 11, 0.1)',
        borderWidth: 2,
        fill: '+1',
        tension: 0.4,
        pointRadius: 4,
        pointHoverRadius: 6,
        pointBackgroundColor: '#F59E0B',
        pointBorderColor: '#ffffff',
        pointBorderWidth: 2,
      },
      {
        label: 'Temperatura minimalna',
        data: minTemps,
        borderColor: '#3B82F6',
        backgroundColor: 'rgba(59, 130, 246, 0.1)',
        borderWidth: 3,
        fill: false,
        tension: 0.4,
        pointRadius: 5,
        pointHoverRadius: 7,
        pointBackgroundColor: '#3B82F6',
        pointBorderColor: '#ffffff',
        pointBorderWidth: 2,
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
          title: function(context: any) {
            const dayIndex = context[0].dataIndex;
            const day = weekData[dayIndex];
            return dayIndex === 0 ? 'Dzisiaj' : formatDate(day.dt);
          },
          label: function(context: any) {
            return `${context.dataset.label}: ${formatTemperature(context.parsed.y)}`;
          },
          afterLabel: function(context: any) {
            const dayIndex = context.dataIndex;
            const day = weekData[dayIndex];
            if (day) {
              return [
                `Pogoda: ${day.weather[0].description}`,
                `Opady: ${Math.round(day.pop * 100)}%`,
                `Wilgotność: ${day.humidity}%`,
                `Wiatr: ${Math.round(day.wind_speed * 3.6)} km/h`,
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
            Wykres temperatury (7 dni)
          </h3>
          <div className="flex items-center space-x-4 text-sm">
            <div className="flex items-center">
              <div className="w-4 h-0.5 bg-red-500 mr-2"></div>
              <span className="text-gray-600">Max</span>
            </div>
            <div className="flex items-center">
              <div className="w-4 h-0.5 bg-yellow-500 mr-2"></div>
              <span className="text-gray-600">Średnia</span>
            </div>
            <div className="flex items-center">
              <div className="w-4 h-0.5 bg-blue-500 mr-2"></div>
              <span className="text-gray-600">Min</span>
            </div>
          </div>
        </div>

        <div className="relative h-80">
          <Line data={data} options={options} />
        </div>

        {/* Weather icons for each day */}
        <div className="mt-6 grid grid-cols-7 gap-2">
          {weekData.map((day, index) => (
            <div key={day.dt} className="text-center p-2 bg-gray-50 rounded-lg">
              <div className="text-xs text-gray-500 mb-1">
                {index === 0 ? 'Dzisiaj' : formatDate(day.dt).split(' ')[0]}
              </div>
              <div className="text-2xl mb-1">
                {getWeatherIcon(day.weather[0].icon)}
              </div>
              <div className="text-xs font-medium text-gray-700">
                <div className="text-red-600">{Math.round(day.temp.max)}°</div>
                <div className="text-blue-600">{Math.round(day.temp.min)}°</div>
              </div>
              <div className="text-xs text-blue-600 mt-1">
                {Math.round(day.pop * 100)}%
              </div>
            </div>
          ))}
        </div>

        {/* Temperature range info */}
        <div className="mt-6 grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="text-center p-3 bg-blue-50 rounded-lg">
            <div className="text-sm text-blue-600 font-medium">Najchłodniej</div>
            <div className="text-lg font-bold text-blue-800">
              {formatTemperature(Math.min(...minTemps))}
            </div>
          </div>
          <div className="text-center p-3 bg-red-50 rounded-lg">
            <div className="text-sm text-red-600 font-medium">Najcieplej</div>
            <div className="text-lg font-bold text-red-800">
              {formatTemperature(Math.max(...maxTemps))}
            </div>
          </div>
          <div className="text-center p-3 bg-green-50 rounded-lg">
            <div className="text-sm text-green-600 font-medium">Średnia max</div>
            <div className="text-lg font-bold text-green-800">
              {formatTemperature(Math.round(maxTemps.reduce((a, b) => a + b, 0) / maxTemps.length))}
            </div>
          </div>
          <div className="text-center p-3 bg-purple-50 rounded-lg">
            <div className="text-sm text-purple-600 font-medium">Amplituda</div>
            <div className="text-lg font-bold text-purple-800">
              {Math.max(...maxTemps) - Math.min(...minTemps)}°C
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WeeklyTemperatureChart;
