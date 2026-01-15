'use client';

import { useState } from 'react';

interface Automation {
  id: number;
  name: string;
  trigger: string;
  action: string;
  response: string;
  enabled: boolean;
}

interface AutomationPanelProps {
  automations: Automation[];
  onAddAutomation: (automation: Omit<Automation, 'id'>) => void;
  onDeleteAutomation: (id: number) => void;
  onToggleAutomation: (id: number) => void;
}

export default function AutomationPanel({
  automations,
  onAddAutomation,
  onDeleteAutomation,
  onToggleAutomation,
}: AutomationPanelProps) {
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    trigger: 'keyword',
    action: 'reply',
    response: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onAddAutomation({ ...formData, enabled: true });
    setFormData({ name: '', trigger: 'keyword', action: 'reply', response: '' });
    setShowForm(false);
  };

  return (
    <div className="bg-white rounded-lg shadow-lg p-6">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-2xl font-semibold text-gray-800">Automations</h2>
        <button
          onClick={() => setShowForm(!showForm)}
          className="px-4 py-2 bg-whatsapp text-white rounded-lg hover:bg-whatsapp-dark transition-colors flex items-center gap-2"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
          </svg>
          Add New
        </button>
      </div>

      {showForm && (
        <form onSubmit={handleSubmit} className="mb-6 p-4 bg-gray-50 rounded-lg border border-gray-200">
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Automation Name
              </label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-whatsapp"
                placeholder="e.g., Welcome Message"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Trigger Type
              </label>
              <select
                value={formData.trigger}
                onChange={(e) => setFormData({ ...formData, trigger: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-whatsapp"
              >
                <option value="keyword">Keyword Match</option>
                <option value="new_contact">New Contact</option>
                <option value="time">Time-based</option>
                <option value="ai">AI Context</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Action
              </label>
              <select
                value={formData.action}
                onChange={(e) => setFormData({ ...formData, action: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-whatsapp"
              >
                <option value="reply">Send Reply</option>
                <option value="forward">Forward Message</option>
                <option value="tag">Add Tag</option>
                <option value="webhook">Call Webhook</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Response Message
              </label>
              <textarea
                value={formData.response}
                onChange={(e) => setFormData({ ...formData, response: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-whatsapp"
                placeholder="Enter the automated response..."
                rows={3}
                required
              />
            </div>

            <div className="flex gap-2">
              <button
                type="submit"
                className="flex-1 px-4 py-2 bg-whatsapp text-white rounded-md hover:bg-whatsapp-dark transition-colors"
              >
                Create Automation
              </button>
              <button
                type="button"
                onClick={() => setShowForm(false)}
                className="px-4 py-2 bg-gray-200 text-gray-700 rounded-md hover:bg-gray-300 transition-colors"
              >
                Cancel
              </button>
            </div>
          </div>
        </form>
      )}

      <div className="space-y-3">
        {automations.length === 0 ? (
          <div className="text-center py-8 text-gray-500">
            <svg className="w-12 h-12 mx-auto mb-3 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
            <p className="text-sm">No automations yet</p>
            <p className="text-xs mt-1">Click "Add New" to create your first automation</p>
          </div>
        ) : (
          automations.map((automation) => (
            <div
              key={automation.id}
              className={`p-4 rounded-lg border-2 transition-all ${
                automation.enabled
                  ? 'border-green-200 bg-green-50'
                  : 'border-gray-200 bg-gray-50'
              }`}
            >
              <div className="flex items-start justify-between mb-2">
                <div className="flex-1">
                  <h3 className="font-semibold text-gray-800">{automation.name}</h3>
                  <div className="flex gap-2 mt-1">
                    <span className="text-xs bg-blue-100 text-blue-800 px-2 py-0.5 rounded-full">
                      {automation.trigger}
                    </span>
                    <span className="text-xs bg-purple-100 text-purple-800 px-2 py-0.5 rounded-full">
                      {automation.action}
                    </span>
                  </div>
                </div>
                <button
                  onClick={() => onToggleAutomation(automation.id)}
                  className={`px-3 py-1 rounded-md text-sm font-medium transition-colors ${
                    automation.enabled
                      ? 'bg-green-500 text-white hover:bg-green-600'
                      : 'bg-gray-300 text-gray-700 hover:bg-gray-400'
                  }`}
                >
                  {automation.enabled ? 'ON' : 'OFF'}
                </button>
              </div>
              <p className="text-sm text-gray-600 mb-3">{automation.response}</p>
              <button
                onClick={() => onDeleteAutomation(automation.id)}
                className="text-xs text-red-600 hover:text-red-800 flex items-center gap-1"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                </svg>
                Delete
              </button>
            </div>
          ))
        )}
      </div>

      <div className="mt-6 p-4 bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg border border-blue-200">
        <h3 className="font-semibold text-gray-800 mb-2 flex items-center gap-2">
          <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          Automation Tips
        </h3>
        <ul className="text-sm text-gray-700 space-y-1">
          <li>• Use keyword triggers for FAQs</li>
          <li>• Set up welcome messages for new contacts</li>
          <li>• Schedule time-based reminders</li>
          <li>• Enable AI context for smart replies</li>
        </ul>
      </div>
    </div>
  );
}
