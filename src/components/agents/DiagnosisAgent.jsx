import React, { useState, useEffect } from 'react';
import { Cpu, TrendingUp, BarChart3, DollarSign } from 'lucide-react';
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const DiagnosisAgent = ({ isActive, onComplete }) => {
  const [progress, setProgress] = useState(0);
  const [currentTask, setCurrentTask] = useState('');
  const [showResults, setShowResults] = useState(false);

  const tasks = [
    'Extracting features…',
    'Running failure models…',
    'Evaluating component stress…',
    'Calculating probabilities…'
  ];

  useEffect(() => {
    if (!isActive) return;

    let taskIndex = 0;
    const taskInterval = setInterval(() => {
      if (taskIndex < tasks.length) {
        setCurrentTask(tasks[taskIndex]);
        taskIndex++;
      }
    }, 800);

    const progressInterval = setInterval(() => {
      setProgress(p => {
        if (p >= 100) {
          clearInterval(progressInterval);
          clearInterval(taskInterval);
          setShowResults(true);
          setTimeout(onComplete, 1000);
          return 100;
        }
        return p + 2;
      });
    }, 50);

    return () => {
      clearInterval(taskInterval);
      clearInterval(progressInterval);
    };
  }, [isActive, onComplete]);

  const trendData = Array.from({ length: 30 }, (_, i) => ({
    day: i,
    health: Math.max(20, 100 - i * 2.5 - Math.random() * 10)
  }));

  const rootCauseData = [
    { cause: 'Vibration', value: 85 },
    { cause: 'Temperature', value: 45 },
    { cause: 'Load', value: 30 }
  ];

  if (!isActive && !showResults) return null;

  return (
    <div className="bg-black border border-red-900/30 p-6">
      <h2 className="text-sm font-bold text-white uppercase tracking-wider flex items-center mb-6">
        <Cpu className="w-4 h-4 mr-3 text-red-500" />
        DIAGNOSIS AGENT
      </h2>

      {!showResults ? (
        <div className="space-y-4">
          <div className="bg-gray-950 border border-gray-900 p-8">
            <div className="flex items-center justify-center mb-6">
              <div className="relative">
                <div className="w-32 h-32 rounded-full border-4 border-gray-900">
                  <div 
                    className="absolute inset-0 rounded-full border-4 border-red-600 transition-all duration-300"
                    style={{
                      clipPath: `polygon(50% 50%, 50% 0%, ${50 + 50 * Math.sin(progress * 3.6 * Math.PI / 180)}% ${50 - 50 * Math.cos(progress * 3.6 * Math.PI / 180)}%, 50% 50%)`
                    }}
                  />
                </div>
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="text-3xl font-bold text-white tabular-nums">{progress}%</span>
                </div>
              </div>
            </div>
            <p className="text-center text-gray-500 text-sm uppercase tracking-wider">{currentTask}</p>
          </div>
        </div>
      ) : (
        <div className="space-y-4">
          <div className="grid grid-cols-3 gap-4">
            <div className="bg-gray-950 border-2 border-red-600 p-4">
              <div className="text-gray-600 text-[10px] uppercase tracking-wider mb-2">Failure Probability</div>
              <div className="text-4xl font-bold text-red-500 tabular-nums">78%</div>
              <div className="text-xs text-red-400 mt-2 uppercase tracking-wide">Critical</div>
            </div>
            
            <div className="bg-gray-950 border border-gray-900 p-4">
              <div className="text-gray-600 text-[10px] uppercase tracking-wider mb-3">Affected Components</div>
              <div className="space-y-2">
                <div className="flex items-center text-xs">
                  <div className="w-1.5 h-1.5 bg-red-500 rounded-full mr-2" />
                  <span className="text-gray-400">Bearing Assembly</span>
                </div>
                <div className="flex items-center text-xs">
                  <div className="w-1.5 h-1.5 bg-red-700 rounded-full mr-2" />
                  <span className="text-gray-400">Motor Shaft</span>
                </div>
                <div className="flex items-center text-xs">
                  <div className="w-1.5 h-1.5 bg-red-900 rounded-full mr-2" />
                  <span className="text-gray-400">Cooling Fan</span>
                </div>
              </div>
            </div>

            <div className="bg-gray-950 border border-gray-900 p-4">
              <div className="text-gray-600 text-[10px] uppercase tracking-wider mb-2">Severity Level</div>
              <div className="inline-block px-3 py-1.5 bg-red-600 text-white font-semibold text-xs uppercase tracking-wider mt-2">
                CRITICAL
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="bg-gray-950 border border-gray-900 p-4">
              <h3 className="text-gray-400 text-[10px] font-semibold mb-3 flex items-center uppercase tracking-wider">
                <TrendingUp className="w-3 h-3 mr-2 text-red-500" />
                Health Forecast
              </h3>
              <ResponsiveContainer width="100%" height={150}>
                <LineChart data={trendData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                  <XAxis dataKey="day" stroke="#9ca3af" fontSize={10} />
                  <YAxis stroke="#9ca3af" fontSize={10} />
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#1f2937', border: '1px solid #374151' }}
                    labelStyle={{ color: '#fff' }}
                  />
                  <Line type="monotone" dataKey="health" stroke="#ef4444" strokeWidth={2} dot={false} />
                </LineChart>
              </ResponsiveContainer>
            </div>

            <div className="bg-gray-950 border border-gray-900 p-4">
              <h3 className="text-gray-400 text-[10px] font-semibold mb-3 flex items-center uppercase tracking-wider">
                <BarChart3 className="w-3 h-3 mr-2 text-red-500" />
                Root Cause
              </h3>
              <ResponsiveContainer width="100%" height={150}>
                <BarChart data={rootCauseData} layout="vertical">
                  <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                  <XAxis type="number" stroke="#9ca3af" fontSize={10} />
                  <YAxis type="category" dataKey="cause" stroke="#9ca3af" fontSize={10} width={80} />
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#1f2937', border: '1px solid #374151' }}
                  />
                  <Bar dataKey="value" fill="#8b5cf6" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="bg-gray-950 border border-red-900 p-4">
            <h3 className="text-gray-400 text-[10px] font-semibold mb-3 flex items-center uppercase tracking-wider">
              <DollarSign className="w-3 h-3 mr-2 text-red-500" />
              Cost Analysis
            </h3>
            <div className="grid grid-cols-2 gap-6">
              <div>
                <div className="text-gray-600 text-xs uppercase tracking-wider mb-1">Preventive Cost</div>
                <div className="text-2xl font-bold text-white tabular-nums">₹12,000</div>
              </div>
              <div>
                <div className="text-gray-600 text-xs uppercase tracking-wider mb-1">Failure Cost</div>
                <div className="text-2xl font-bold text-red-500 tabular-nums">₹1,10,000</div>
              </div>
            </div>
            <div className="mt-4 pt-4 border-t border-gray-900 text-gray-400 text-xs">
              POTENTIAL SAVINGS: <span className="text-white font-bold">₹98,000</span> <span className="text-gray-600">(89% reduction)</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default DiagnosisAgent;
