import React, { useState } from 'react';
import SMSForm from './components/SMSForm';
import ApiStatus from './components/ApiStatus';

type Status = 'idle' | 'success' | 'error';

function App() {
  const [isLoading, setIsLoading] = useState(false);
  const [status, setStatus] = useState<Status>('idle');
  const [errorMessage, setErrorMessage] = useState<string>('');

  const handleSendSMS = async (phoneNumber: string, message: string) => {
    setIsLoading(true);
    setStatus('idle');
    setErrorMessage('');

    try {
      const response = await fetch('http://localhost:3001/api/sms/send', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          phoneNumber,
          message,
        }),
      });

      const data = await response.json();

      if (data.success) {
        setStatus('success');
      } else {
        setStatus('error');
        setErrorMessage(data.error || 'Failed to send SMS');
      }
    } catch (error) {
      setStatus('error');
      setErrorMessage('Network error. Please check if the server is running.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 flex flex-col items-center justify-center p-4">
      <ApiStatus />
      
      <SMSForm
        onSendSMS={handleSendSMS}
        isLoading={isLoading}
        status={status}
        errorMessage={errorMessage}
      />

      {/* Footer */}
      <div className="mt-8 text-center">
        <p className="text-gray-500 text-sm">
          Powered by <span className="font-semibold text-gray-700">Sms Align</span>
        </p>
        <p className="text-gray-400 text-xs mt-1">
         
        </p>
      </div>
    </div>
  );
}

export default App;