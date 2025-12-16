import React, { useState, useEffect } from 'react';
import { Bell, CheckCircle } from 'lucide-react';

const NotificationAgent = ({ isActive }) => {
  const [showCustomer, setShowCustomer] = useState(false);
  const [showManufacturer, setShowManufacturer] = useState(false);

  useEffect(() => {
    if (!isActive) return;

    setTimeout(() => setShowCustomer(true), 500);
    setTimeout(() => setShowManufacturer(true), 1500);
  }, [isActive]);

  if (!isActive) return null;

  return (
    <div className="bg-black border border-red-900/30 p-6">
      <h2 className="text-sm font-bold text-white uppercase tracking-wider flex items-center mb-6">
        <Bell className="w-4 h-4 mr-3 text-red-500" />
        NOTIFICATION AGENT
      </h2>

      <div className="grid grid-cols-2 gap-4">
        <div className={`bg-gray-950 border border-red-900 p-6 transition-all duration-500 ${
          showCustomer ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
        }`}>
          <div className="flex items-center mb-4">
            <CheckCircle className="w-5 h-5 text-red-500 mr-2" />
            <h3 className="text-white font-bold text-sm uppercase tracking-wider">Customer Notification</h3>
          </div>
          <div className="bg-black border border-gray-900 p-4">
            <p className="text-white font-semibold mb-3 text-sm">
              MAINTENANCE SCHEDULED
            </p>
            <p className="text-gray-500 text-xs mb-4">
              Notification will be sent 24 hours prior to service.
            </p>
            <div className="pt-3 border-t border-gray-900">
              <div className="text-xs text-gray-600 space-y-1.5">
                <div>• Email confirmation sent</div>
                <div>• SMS notification sent</div>
                <div>• App alert sent</div>
              </div>
            </div>
          </div>
        </div>

        <div className={`bg-gray-950 border border-red-900 p-6 transition-all duration-500 ${
          showManufacturer ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
        }`}>
          <div className="flex items-center mb-4">
            <CheckCircle className="w-5 h-5 text-red-500 mr-2" />
            <h3 className="text-white font-bold text-sm uppercase tracking-wider">Manufacturer Report</h3>
          </div>
          <div className="bg-black border border-gray-900 p-4">
            <p className="text-white font-semibold mb-3 text-sm">
              DIAGNOSTIC DATA TRANSMITTED
            </p>
            <div className="text-xs text-gray-500 space-y-2">
              <div className="flex items-center">
                <div className="w-1 h-1 bg-red-500 rounded-full mr-2" />
                Failure forecast data
              </div>
              <div className="flex items-center">
                <div className="w-1 h-1 bg-red-500 rounded-full mr-2" />
                Component stress analysis
              </div>
              <div className="flex items-center">
                <div className="w-1 h-1 bg-red-500 rounded-full mr-2" />
                Maintenance recommendation
              </div>
              <div className="flex items-center">
                <div className="w-1 h-1 bg-red-500 rounded-full mr-2" />
                Cost-benefit analysis
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NotificationAgent;
