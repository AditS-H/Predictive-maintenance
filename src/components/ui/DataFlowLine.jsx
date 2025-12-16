import React from 'react';

const DataFlowLine = ({ active }) => (
  <div className="relative h-1 bg-gray-700 overflow-hidden rounded-full">
    {active && (
      <div 
        className="absolute inset-0 bg-gradient-to-r from-transparent via-blue-400 to-transparent animate-pulse"
        style={{ animation: 'flow 2s linear infinite' }} 
      />
    )}
  </div>
);

export default DataFlowLine;
