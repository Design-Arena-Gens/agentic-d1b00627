'use client';

import { useState, useEffect } from 'react';
import AutomationPanel from '@/components/AutomationPanel';
import MessageList from '@/components/MessageList';
import ConnectionStatus from '@/components/ConnectionStatus';

export default function Home() {
  const [isConnected, setIsConnected] = useState(false);
  const [qrCode, setQrCode] = useState('');
  const [messages, setMessages] = useState<any[]>([]);
  const [automations, setAutomations] = useState<any[]>([]);

  useEffect(() => {
    // Simulate QR code generation for demo
    const demoQR = 'https://wa.me/qr/demo-whatsapp-automation-' + Date.now();
    setQrCode(demoQR);

    // Load saved automations from localStorage
    const savedAutomations = localStorage.getItem('automations');
    if (savedAutomations) {
      setAutomations(JSON.parse(savedAutomations));
    }

    // Simulate connection after 3 seconds
    const timer = setTimeout(() => {
      setIsConnected(true);
    }, 3000);

    return () => clearTimeout(timer);
  }, []);

  const handleConnect = () => {
    setIsConnected(true);
  };

  const handleDisconnect = () => {
    setIsConnected(false);
    const demoQR = 'https://wa.me/qr/demo-whatsapp-automation-' + Date.now();
    setQrCode(demoQR);
  };

  const handleAddAutomation = (automation: any) => {
    const newAutomations = [...automations, { ...automation, id: Date.now() }];
    setAutomations(newAutomations);
    localStorage.setItem('automations', JSON.stringify(newAutomations));
  };

  const handleDeleteAutomation = (id: number) => {
    const filtered = automations.filter(a => a.id !== id);
    setAutomations(filtered);
    localStorage.setItem('automations', JSON.stringify(filtered));
  };

  const handleToggleAutomation = (id: number) => {
    const updated = automations.map(a =>
      a.id === id ? { ...a, enabled: !a.enabled } : a
    );
    setAutomations(updated);
    localStorage.setItem('automations', JSON.stringify(updated));
  };

  useEffect(() => {
    if (isConnected) {
      // Simulate incoming messages for demo
      const demoMessages = [
        { id: 1, from: '+1234567890', text: 'Hello!', timestamp: new Date().toISOString(), type: 'incoming' },
        { id: 2, from: '+1234567890', text: 'How can I help you?', timestamp: new Date().toISOString(), type: 'outgoing', automated: true },
      ];
      setMessages(demoMessages);
    }
  }, [isConnected]);

  return (
    <main className="min-h-screen bg-gradient-to-br from-green-50 via-white to-emerald-50">
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8 text-center">
          <h1 className="text-4xl font-bold text-gray-900 mb-2 flex items-center justify-center gap-3">
            <svg className="w-10 h-10 text-whatsapp" fill="currentColor" viewBox="0 0 24 24">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
            </svg>
            WhatsApp Automation Agent
          </h1>
          <p className="text-gray-600">Automate your WhatsApp messaging with intelligent agents</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-6">
            <ConnectionStatus
              isConnected={isConnected}
              qrCode={qrCode}
              onConnect={handleConnect}
              onDisconnect={handleDisconnect}
            />

            <MessageList messages={messages} />
          </div>

          <div className="lg:col-span-1">
            <AutomationPanel
              automations={automations}
              onAddAutomation={handleAddAutomation}
              onDeleteAutomation={handleDeleteAutomation}
              onToggleAutomation={handleToggleAutomation}
            />
          </div>
        </div>
      </div>
    </main>
  );
}
