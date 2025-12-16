import React, { useState } from 'react';
import TopBar from './components/layout/TopBar';
import Sidebar from './components/layout/Sidebar';
import SensorMonitoring from './components/agents/SensorMonitoring';
import DiagnosisAgent from './components/agents/DiagnosisAgent';
import SchedulingAgent from './components/agents/SchedulingAgent';
import NotificationAgent from './components/agents/NotificationAgent';
import AgentFlowVisualizer from './components/visualizers/AgentFlowVisualizer';
import AnomalyAlert from './components/modals/AnomalyAlert';

const Dashboard = () => {
  const [activeStep, setActiveStep] = useState(1);
  const [showAnomalyAlert, setShowAnomalyAlert] = useState(false);
  const [anomalyDetected, setAnomalyDetected] = useState(false);
  const [status, setStatus] = useState('active');
  const [alertLevel, setAlertLevel] = useState('normal');

  const handleAnomalyDetected = () => {
    setShowAnomalyAlert(true);
    setAnomalyDetected(true);
    setStatus('alert');
    setAlertLevel('warning');
  };

  const handleAnomalyConfirm = () => {
    setShowAnomalyAlert(false);
    setActiveStep(2);
    setAlertLevel('critical');
  };

  const handleDiagnosisComplete = () => {
    setTimeout(() => setActiveStep(3), 500);
  };

  const handleSchedulingComplete = () => {
    setTimeout(() => {
      setActiveStep(4);
      setAlertLevel('normal');
      setStatus('active');
    }, 500);
  };

  return (
    <div className="min-h-screen bg-black">
      <style>{`
        @keyframes shake {
          0%, 100% { transform: translateX(0); }
          25% { transform: translateX(-10px); }
          75% { transform: translateX(10px); }
        }
        
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        
        @keyframes flowLine {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(100%); }
        }
        
        @keyframes pulse-red {
          0%, 100% { box-shadow: 0 0 0 0 rgba(220, 38, 38, 0.7); }
          50% { box-shadow: 0 0 0 10px rgba(220, 38, 38, 0); }
        }
        
        .animate-shake {
          animation: shake 0.5s ease-in-out;
        }
        
        .animate-fadeIn {
          animation: fadeIn 0.3s ease-in-out;
        }
        
        .pulse-red {
          animation: pulse-red 2s infinite;
        }
        
        body {
          background: #000;
        }
      `}</style>
      
      <TopBar status={status} alertLevel={alertLevel} />
      
      <div className="flex h-[calc(100vh-80px)]">
        <Sidebar activeStep={activeStep} />
        
        <div className="flex-1 p-6 overflow-y-auto">
          <AgentFlowVisualizer activeStep={activeStep} />
          
          <div className="space-y-6">
            <SensorMonitoring 
              onAnomalyDetected={handleAnomalyDetected}
              anomalyDetected={anomalyDetected}
            />
            
            {activeStep >= 2 && (
              <DiagnosisAgent 
                isActive={activeStep === 2}
                onComplete={handleDiagnosisComplete}
              />
            )}
            
            {activeStep >= 3 && (
              <SchedulingAgent 
                isActive={activeStep === 3}
                onComplete={handleSchedulingComplete}
              />
            )}
            
            {activeStep >= 4 && (
              <NotificationAgent isActive={activeStep === 4} />
            )}
          </div>
        </div>
      </div>
      
      <AnomalyAlert 
        show={showAnomalyAlert}
        onConfirm={handleAnomalyConfirm}
      />
    </div>
  );
};

export default Dashboard;
