import React from 'react';
import { AlertTriangle } from 'lucide-react';

const AnomalyAlert = ({ show, onConfirm }) => {
  if (!show) return null;

  return (
    <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 animate-fadeIn">
      <div className="bg-black border-2 border-red-600 p-8 max-w-md shadow-2xl animate-shake">
        <div className="flex items-center justify-center mb-6">
          <AlertTriangle className="w-16 h-16 text-red-500" />
        </div>
        <h3 className="text-xl font-bold text-white text-center mb-6 uppercase tracking-wider">ANOMALY DETECTED</h3>
        <div className="bg-gray-950 border border-red-900 p-5 mb-6">
          <div className="text-sm space-y-3">
            <div className="flex justify-between">
              <span className="text-gray-500 uppercase tracking-wider text-xs">Sensor:</span>
              <span className="text-red-400 font-semibold">Vibration Sensor #3</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-500 uppercase tracking-wider text-xs">Deviation:</span>
              <span className="text-red-400 font-semibold tabular-nums">+47%</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-500 uppercase tracking-wider text-xs">Timestamp:</span>
              <span className="text-gray-400 font-mono text-xs">{new Date().toLocaleTimeString()}</span>
            </div>
          </div>
        </div>
        <button 
          onClick={onConfirm}
          className="w-full bg-red-600 hover:bg-red-700 text-white font-bold py-3 uppercase tracking-wider text-sm transition-colors"
        >
          RUN DIAGNOSIS
        </button>
      </div>
    </div>
  );
};

export default AnomalyAlert;
