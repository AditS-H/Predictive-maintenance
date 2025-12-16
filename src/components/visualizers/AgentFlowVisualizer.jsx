import React from 'react';
import { Activity, Cpu, Calendar, Bell } from 'lucide-react';

const AgentFlowVisualizer = ({ activeStep }) => {
  const agents = [
    { id: 1, name: 'Sensor Agent', icon: Activity, color: 'blue' },
    { id: 2, name: 'Diagnosis Agent', icon: Cpu, color: 'purple' },
    { id: 3, name: 'Scheduling Agent', icon: Calendar, color: 'orange' },
    { id: 4, name: 'Notification Agent', icon: Bell, color: 'green' }
  ];

  return (
    <div className="bg-black border border-red-900/30 p-6 mb-6">
      <h3 className="text-white text-sm font-semibold mb-4 uppercase tracking-wider">AGENT WORKFLOW</h3>
      <div className="flex items-center justify-between">
        {agents.map((agent, index) => {
          const Icon = agent.icon;
          const isActive = activeStep >= agent.id;
          const isCurrent = activeStep === agent.id;
          
          return (
            <React.Fragment key={agent.id}>
              <div className="flex flex-col items-center">
                <div className={`p-3 rounded transition-all duration-300 ${
                  isCurrent ? 'bg-red-600 border border-red-500' :
                  isActive ? 'bg-red-950 border border-red-900' :
                  'bg-gray-950 border border-gray-900'
                }`}>
                  <Icon className={`w-4 h-4 ${isActive ? 'text-red-400' : 'text-gray-700'}`} />
                </div>
                <span className={`text-[10px] mt-2 uppercase tracking-wider ${isActive ? 'text-red-400' : 'text-gray-700'}`}>
                  {agent.name}
                </span>
                {isCurrent && (
                  <div className="mt-1 text-[9px] text-gray-600 font-mono">
                    {new Date().toLocaleTimeString()}
                  </div>
                )}
              </div>
              
              {index < agents.length - 1 && (
                <div className="flex-1 flex items-center mx-4">
                  <div className="relative w-full h-px bg-gray-900 overflow-hidden">
                    {activeStep > agent.id && (
                      <div 
                        className="absolute inset-0 bg-red-600"
                      />
                    )}
                  </div>
                </div>
              )}
            </React.Fragment>
          );
        })}
      </div>
      
      <div className="mt-6 bg-gray-950 border border-gray-900 p-4 max-h-32 overflow-y-auto">
        <div className="text-[10px] font-mono space-y-1.5">
          {activeStep >= 1 && (
            <div className="text-gray-500">[{new Date().toLocaleTimeString()}] <span className="text-red-400">ANOMALY DETECTED</span> - Vibration Sensor #3</div>
          )}
          {activeStep >= 2 && (
            <div className="text-gray-500">[{new Date().toLocaleTimeString()}] <span className="text-red-400">DIAGNOSIS COMPLETE</span> - 78% failure probability</div>
          )}
          {activeStep >= 3 && (
            <div className="text-gray-500">[{new Date().toLocaleTimeString()}] <span className="text-red-400">SCHEDULE CONFIRMED</span> - Oct 14, 10:00 AM</div>
          )}
          {activeStep >= 4 && (
            <div className="text-gray-500">[{new Date().toLocaleTimeString()}] <span className="text-red-400">NOTIFICATIONS SENT</span> - Customer & Manufacturer</div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AgentFlowVisualizer;
