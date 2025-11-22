import React, { useState } from 'react';
import { Send, Phone, MessageSquare, Loader2, CheckCircle, AlertCircle } from 'lucide-react';

interface SMSFormProps {
  onSendSMS: (phoneNumber: string, message: string) => Promise<void>;
  isLoading: boolean;
  status: 'idle' | 'success' | 'error';
  errorMessage?: string;
}

export default function SMSForm({ onSendSMS, isLoading, status, errorMessage }: SMSFormProps) {
  const [phoneNumber, setPhoneNumber] = useState('');
  const [message, setMessage] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (phoneNumber.trim() && message.trim()) {
      await onSendSMS(phoneNumber.trim(), message.trim());
    }
  };

  const formatPhoneNumber = (value: string) => {
    // Remove all non-digits
    const cleaned = value.replace(/\D/g, '');
    
    // Add + prefix if not present and has digits
    if (cleaned.length > 0 && !value.startsWith('+')) {
      return '+' + cleaned;
    }
    return value.startsWith('+') ? '+' + cleaned : cleaned;
  };

  const isFormValid = phoneNumber.trim().length > 0 && message.trim().length > 0;

  return (
    <div className="w-full max-w-2xl mx-auto bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 px-8 py-6">
        <div className="flex items-center space-x-3">
          <div className="bg-white/20 p-3 rounded-xl">
            <MessageSquare className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-white">SMS Sender</h1>
            <p className="text-blue-100">Send text messages instantly</p>
          </div>
        </div>
      </div>

      {/* Form */}
      <form onSubmit={handleSubmit} className="p-8 space-y-6">
        {/* Phone Number Input */}
        <div className="space-y-2">
          <label htmlFor="phoneNumber" className="flex items-center space-x-2 text-sm font-semibold text-gray-700">
            <Phone className="w-4 h-4" />
            <span>Phone Number</span>
          </label>
          <input
            type="tel"
            id="phoneNumber"
            value={phoneNumber}
            onChange={(e) => setPhoneNumber(formatPhoneNumber(e.target.value))}
            placeholder="+1234567890"
            className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 text-lg"
            disabled={isLoading}
          />
          <p className="text-xs text-gray-500">Include country code (e.g., +1 for US, +33 for France)</p>
        </div>

        {/* Message Input */}
        <div className="space-y-2">
          <label htmlFor="message" className="flex items-center space-x-2 text-sm font-semibold text-gray-700">
            <MessageSquare className="w-4 h-4" />
            <span>Message</span>
            <span className="text-gray-400 font-normal">({message.length}/160)</span>
          </label>
          <textarea
            id="message"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Enter your message here..."
            rows={4}
            maxLength={160}
            className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 text-lg resize-none"
            disabled={isLoading}
          />
        </div>

        {/* Status Messages */}
        {status === 'success' && (
          <div className="flex items-center space-x-2 p-4 bg-green-50 border border-green-200 rounded-xl">
            <CheckCircle className="w-5 h-5 text-green-600" />
            <p className="text-green-700 font-medium">Message sent successfully!</p>
          </div>
        )}

        {status === 'error' && (
          <div className="flex items-center space-x-2 p-4 bg-red-50 border border-red-200 rounded-xl">
            <AlertCircle className="w-5 h-5 text-red-600" />
            <p className="text-red-700 font-medium">{errorMessage || 'Failed to send message'}</p>
          </div>
        )}

        {/* Send Button */}
        <button
          type="submit"
          disabled={!isFormValid || isLoading}
          className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold py-4 px-6 rounded-xl hover:from-blue-700 hover:to-purple-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2"
        >
          {isLoading ? (
            <>
              <Loader2 className="w-5 h-5 animate-spin" />
              <span>Sending...</span>
            </>
          ) : (
            <>
              <Send className="w-5 h-5" />
              <span>Send Message</span>
            </>
          )}
        </button>
      </form>
    </div>
  );
}