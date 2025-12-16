import React, { useState, useEffect } from 'react';
import { Calendar } from 'lucide-react';

const SchedulingAgent = ({ isActive, onComplete }) => {
  const [progress, setProgress] = useState(0);
  const [showSchedule, setShowSchedule] = useState(false);

  useEffect(() => {
    if (!isActive) return;

    const interval = setInterval(() => {
      setProgress(p => {
        if (p >= 100) {
          clearInterval(interval);
          setShowSchedule(true);
          setTimeout(onComplete, 1000);
          return 100;
        }
        return p + 5;
      });
    }, 100);

    return () => clearInterval(interval);
  }, [isActive, onComplete]);

  if (!isActive && !showSchedule) return null;

  return (
    <div className="bg-black border border-red-900/30 p-6">
      <h2 className="text-sm font-bold text-white uppercase tracking-wider flex items-center mb-6">
        <Calendar className="w-4 h-4 mr-3 text-red-500" />
        SCHEDULING AGENT
      </h2>

      {!showSchedule ? (
        <div className="bg-gray-950 border border-gray-900 p-6">
          <div className="mb-6">
            <div className="flex justify-between text-xs text-gray-600 uppercase tracking-wider mb-3">
              <span>Optimizing Schedule</span>
              <span className="text-white tabular-nums">{progress}%</span>
            </div>
            <div className="w-full bg-gray-900 h-1">
              <div 
                className="bg-red-600 h-1 transition-all duration-300"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>
          <div className="text-gray-600 text-xs space-y-2">
            <div>• TECHNICIAN AVAILABILITY</div>
            <div>• PARTS INVENTORY CHECK</div>
            <div>• SERVICE LOCATION ANALYSIS</div>
          </div>
        </div>
      ) : (
        <div className="bg-gray-950 border border-red-900 p-6">
          <h3 className="text-white font-bold text-sm uppercase tracking-wider mb-6">SCHEDULED MAINTENANCE</h3>
          
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-black border border-gray-900 p-4">
              <div className="text-gray-600 text-[10px] uppercase tracking-wider mb-2">Service Date</div>
              <div className="text-white font-bold text-lg">14 Oct 2025</div>
            </div>
            
            <div className="bg-black border border-gray-900 p-4">
              <div className="text-gray-600 text-[10px] uppercase tracking-wider mb-2">Time Slot</div>
              <div className="text-white font-bold text-lg">10:00 AM – 12:00 PM</div>
            </div>
            
            <div className="bg-black border border-gray-900 p-4">
              <div className="text-gray-600 text-[10px] uppercase tracking-wider mb-2">Service Center</div>
              <div className="text-white font-bold">Bangalore Hub #2</div>
            </div>
            
            <div className="bg-black border border-gray-900 p-4">
              <div className="text-gray-600 text-[10px] uppercase tracking-wider mb-2">Priority</div>
              <div className="inline-block px-3 py-1 bg-red-600 text-white font-bold text-xs uppercase tracking-wider">
                HIGH
              </div>
            </div>
          </div>

          <div className="mt-4 bg-black border border-gray-900 p-4">
            <div className="text-gray-600 text-[10px] uppercase tracking-wider mb-3">Assigned Resources</div>
            <div className="space-y-2 text-sm">
              <div className="flex items-center justify-between">
                <span className="text-gray-400">Technician:</span>
                <span className="text-white font-semibold">Rajesh Kumar</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-gray-400">Parts Status:</span>
                <span className="text-white font-semibold">Available</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-gray-400">Duration:</span>
                <span className="text-white font-semibold">2 hours</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default SchedulingAgent;
