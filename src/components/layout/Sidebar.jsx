import React from 'react';
import { Activity, Cpu, Calendar, Bell } from 'lucide-react';

const Sidebar = ({ activeStep }) => {
  const steps = [
    { id: 1, icon: Activity, label: 'Sensors', color: 'blue' },
    { id: 2, icon: Cpu, label: 'Diagnosis', color: 'purple' },
    { id: 3, icon: Calendar, label: 'Schedule', color: 'orange' },
    { id: 4, icon: Bell, label: 'Notify', color: 'green' }
  ];

  return (
    <div className="bg-black border-r border-red-900/30 w-24 flex flex-col items-center py-12 space-y-8">
      {steps.map((step) => {
        const Icon = step.icon;
        const isActive = activeStep >= step.id;
        const isCurrent = activeStep === step.id;
        
        return (
          <div key={step.id} className="relative flex flex-col items-center">
            <div className={`p-4 rounded transition-all duration-300 ${
              isCurrent ? 'bg-red-600 border border-red-500' :
              isActive ? 'bg-red-950 border border-red-900' :
              'bg-gray-950 border border-gray-900'
            }`}>
              <Icon className={`w-5 h-5 ${
                isActive ? 'text-red-400' : 'text-gray-600'
              }`} />
            </div>
            <span className={`text-[10px] uppercase tracking-wider mt-2 ${
              isActive ? 'text-red-400' : 'text-gray-700'
            }`}>{step.label}</span>
            {step.id < 4 && (
              <div className={`w-px h-6 mt-4 ${
                activeStep > step.id ? 'bg-red-800' : 'bg-gray-900'
              }`} />
            )}
          </div>
        );
      })}
    </div>
  );
};

export default Sidebar;
