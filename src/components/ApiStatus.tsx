import React, { useEffect, useState } from 'react';
import { Server, Wifi, WifiOff } from 'lucide-react';

export default function ApiStatus() {
  const [isConnected, setIsConnected] = useState<boolean | null>(null);

  useEffect(() => {
    const checkConnection = async () => {
      try {
        const response = await fetch('http://localhost:3001/api/health');
        setIsConnected(response.ok);
      } catch {
        setIsConnected(false);
      }
    };

    checkConnection();
    const interval = setInterval(checkConnection, 10000); // Check every 10 seconds

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex items-center justify-center mb-8">
      <div className={`flex items-center space-x-2 px-4 py-2 rounded-full text-sm font-medium ${
        isConnected === null 
          ? 'bg-gray-100 text-gray-600'
          : isConnected 
          ? 'bg-green-100 text-green-700'
          : 'bg-red-100 text-red-700'
      }`}>
        {isConnected === null ? (
          <Server className="w-4 h-4" />
        ) : isConnected ? (
          <Wifi className="w-4 h-4" />
        ) : (
          <WifiOff className="w-4 h-4" />
        )}
        <span>
          {isConnected === null 
            ? 'Checking server...'
            : isConnected 
            ? 'Server connected'
            : 'Server disconnected'
          }
        </span>
      </div>
    </div>
  );
}