import React from 'react';
import GlowingDot from '../ui/GlowingDot';

const TopBar = ({ status, alertLevel }) => (
  <div className="bg-black border-b border-red-900/30 px-8 py-5">
    <div className="flex justify-between items-center">
      <div className="flex items-center space-x-8">
        <h1 className="text-2xl font-bold text-white tracking-tight">PREDICTIVE MAINTENANCE</h1>
        <div className="h-6 w-px bg-red-900/50"></div>
        <div className="flex items-center space-x-3">
          <div className={`w-2 h-2 rounded-full ${status === 'active' ? 'bg-red-500' : 'bg-red-600 pulse-red'}`}></div>
          <span className="text-gray-400 text-sm uppercase tracking-wider">{status === 'active' ? 'OPERATIONAL' : 'ALERT MODE'}</span>
        </div>
      </div>
      <div className="flex items-center space-x-6">
        <div className="text-gray-500 text-sm font-mono">
          {new Date().toLocaleTimeString()}
        </div>
        <div className={`px-4 py-1.5 rounded font-semibold text-xs uppercase tracking-wider ${
          alertLevel === 'critical' ? 'bg-red-600 text-white' :
          alertLevel === 'warning' ? 'bg-red-900/50 text-red-400 border border-red-800' :
          'bg-gray-900 text-gray-400 border border-gray-800'
        }`}>
          {alertLevel === 'critical' ? 'CRITICAL' : alertLevel === 'warning' ? 'WARNING' : 'NORMAL'}
        </div>
      </div>
    </div>
  </div>
);

export default TopBar;
