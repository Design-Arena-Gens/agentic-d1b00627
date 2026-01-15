'use client';

import { QRCodeSVG } from 'qrcode.react';

interface ConnectionStatusProps {
  isConnected: boolean;
  qrCode: string;
  onConnect: () => void;
  onDisconnect: () => void;
}

export default function ConnectionStatus({
  isConnected,
  qrCode,
  onConnect,
  onDisconnect,
}: ConnectionStatusProps) {
  return (
    <div className="bg-white rounded-lg shadow-lg p-6">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-2xl font-semibold text-gray-800">Connection Status</h2>
        <div className="flex items-center gap-2">
          <div className={`w-3 h-3 rounded-full ${isConnected ? 'bg-green-500' : 'bg-red-500'} animate-pulse`}></div>
          <span className={`font-medium ${isConnected ? 'text-green-600' : 'text-red-600'}`}>
            {isConnected ? 'Connected' : 'Disconnected'}
          </span>
        </div>
      </div>

      {!isConnected ? (
        <div className="text-center py-8">
          <div className="mb-6">
            <p className="text-gray-600 mb-4">Scan this QR code with your WhatsApp mobile app:</p>
            <div className="inline-block bg-white p-4 rounded-lg border-2 border-gray-200">
              <QRCodeSVG value={qrCode} size={200} />
            </div>
          </div>
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 text-left">
            <p className="text-sm text-blue-900 font-medium mb-2">How to connect:</p>
            <ol className="text-sm text-blue-800 space-y-1 list-decimal list-inside">
              <li>Open WhatsApp on your phone</li>
              <li>Tap Menu or Settings and select Linked Devices</li>
              <li>Tap Link a Device</li>
              <li>Point your phone at this screen to scan the QR code</li>
            </ol>
          </div>
        </div>
      ) : (
        <div className="text-center py-8">
          <div className="mb-4">
            <svg className="w-20 h-20 mx-auto text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <p className="text-xl font-medium text-gray-800 mb-2">Successfully Connected!</p>
          <p className="text-gray-600 mb-6">Your WhatsApp is now linked and ready for automation</p>
          <button
            onClick={onDisconnect}
            className="px-6 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors"
          >
            Disconnect
          </button>
        </div>
      )}
    </div>
  );
}
