import React, { useState, useEffect } from 'react';
import { Activity, Zap, Droplet, Cpu } from 'lucide-react';
import { ResponsiveContainer, AreaChart, Area } from 'recharts';
import GlowingDot from '../ui/GlowingDot';

const SensorMonitoring = ({ onAnomalyDetected, anomalyDetected }) => {
  const [sensorData, setSensorData] = useState({
    temperature: [],
    vibration: [],
    pressure: [],
    power: []
  });

  useEffect(() => {
    const interval = setInterval(() => {
      const now = Date.now();
      
      setSensorData(prev => {
        const anomaly = !anomalyDetected && Math.random() > 0.95;
        
        const newData = {
          temperature: [...prev.temperature.slice(-20), { time: now, value: 65 + Math.random() * 10 }],
          vibration: [...prev.vibration.slice(-20), { 
            time: now, 
            value: anomaly ? 85 + Math.random() * 15 : 35 + Math.random() * 15 
          }],
          pressure: [...prev.pressure.slice(-20), { time: now, value: 100 + Math.random() * 20 }],
          power: [...prev.power.slice(-20), { time: now, value: 220 + Math.random() * 10 }]
        };
        
        if (anomaly) {
          setTimeout(() => onAnomalyDetected(), 500);
        }
        
        return newData;
      });
    }, 500);

    return () => clearInterval(interval);
  }, [anomalyDetected, onAnomalyDetected]);

  const sensors = [
    { name: 'Temperature', icon: Zap, data: sensorData.temperature, unit: '°C', color: '#ef4444', threshold: 75 },
    { name: 'Vibration', icon: Activity, data: sensorData.vibration, unit: 'Hz', color: '#8b5cf6', threshold: 50 },
    { name: 'Pressure', icon: Droplet, data: sensorData.pressure, unit: 'PSI', color: '#3b82f6', threshold: 115 },
    { name: 'Power', icon: Cpu, data: sensorData.power, unit: 'V', color: '#10b981', threshold: 230 }
  ];

  return (
    <div className="bg-black border border-red-900/30 p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-sm font-bold text-white uppercase tracking-wider flex items-center">
          <Activity className="w-4 h-4 mr-3 text-red-500" />
          SENSOR MONITORING
        </h2>
        <div className="flex items-center space-x-2">
          <div className="w-1.5 h-1.5 bg-red-500 rounded-full animate-pulse"></div>
          <span className="text-gray-500 text-xs uppercase tracking-wider">LIVE</span>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        {sensors.map((sensor) => {
          const Icon = sensor.icon;
          const latestValue = sensor.data[sensor.data.length - 1]?.value || 0;
          const isAnomalous = latestValue > sensor.threshold;
          
          return (
            <div key={sensor.name} className={`bg-gray-950 border p-4 ${
              isAnomalous ? 'border-red-600 pulse-red' : 'border-gray-900'
            }`}>
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center space-x-3">
                  <Icon className="w-4 h-4" style={{ color: isAnomalous ? '#dc2626' : '#4b5563' }} />
                  <span className="text-gray-400 text-xs uppercase tracking-wider">{sensor.name}</span>
                </div>
                <span className={`text-xl font-bold tabular-nums ${
                  isAnomalous ? 'text-red-500' : 'text-white'
                }`}>
                  {latestValue.toFixed(1)}<span className="text-xs ml-1 text-gray-600">{sensor.unit}</span>
                </span>
              </div>
              
              <ResponsiveContainer width="100%" height={80}>
                <AreaChart data={sensor.data}>
                  <defs>
                    <linearGradient id={`gradient-${sensor.name}`} x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor={sensor.color} stopOpacity={0.8}/>
                      <stop offset="95%" stopColor={sensor.color} stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <Area 
                    type="monotone" 
                    dataKey="value" 
                    stroke={sensor.color} 
                    fill={`url(#gradient-${sensor.name})`}
                    strokeWidth={2}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default SensorMonitoring;
