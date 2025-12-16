import React from 'react';

const GlowingDot = ({ color, size = 'sm', pulse = true }) => {
  const sizeClasses = {
    sm: 'w-2 h-2',
    md: 'w-3 h-3',
    lg: 'w-4 h-4'
  };
  
  return (
    <div 
      className={`${sizeClasses[size]} ${color} rounded-full ${pulse ? 'animate-pulse' : ''}`} 
      style={{ boxShadow: `0 0 10px ${color === 'bg-red-500' ? '#ef4444' : color === 'bg-green-500' ? '#22c55e' : '#eab308'}` }} 
    />
  );
};

export default GlowingDot;
