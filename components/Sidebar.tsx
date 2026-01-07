
import React from 'react';
import { AppView } from '../types';

interface SidebarProps {
  currentView: AppView;
  onViewChange: (view: AppView) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ currentView, onViewChange }) => {
  const items = [
    { id: AppView.DASHBOARD, label: 'Overview', icon: '📊' },
    { id: AppView.AI_CHAT, label: 'Azure Chat', icon: '💬' },
    { id: AppView.IMAGE_GEN, label: 'Dream Weaver', icon: '🎨' },
    { id: AppView.ANALYTICS, label: 'Market Pulse', icon: '📈' },
  ];

  return (
    <aside className="w-64 bg-slate-900 border-r border-blue-900/50 flex flex-col h-screen fixed left-0 top-0 transition-all">
      <div className="p-6">
        <div className="flex items-center gap-3 mb-8">
          <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center shadow-lg shadow-blue-500/20">
            <span className="text-xl font-bold">A</span>
          </div>
          <h1 className="text-xl font-bold tracking-tight text-blue-100">Azure Studio</h1>
        </div>

        <nav className="space-y-2">
          {items.map((item) => (
            <button
              key={item.id}
              onClick={() => onViewChange(item.id)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 ${
                currentView === item.id
                  ? 'bg-blue-600/20 text-blue-400 border border-blue-500/30 shadow-[0_0_15px_rgba(59,130,246,0.1)]'
                  : 'text-slate-400 hover:bg-slate-800 hover:text-slate-200'
              }`}
            >
              <span className="text-lg">{item.icon}</span>
              <span className="font-medium">{item.label}</span>
            </button>
          ))}
        </nav>
      </div>

      <div className="mt-auto p-6 border-t border-blue-900/30">
        <div className="bg-blue-900/20 rounded-xl p-4 border border-blue-800/30">
          <p className="text-xs text-blue-400 font-semibold mb-1">PRO PLAN</p>
          <p className="text-xs text-slate-400">Unlimited Blue Dreams</p>
          <div className="mt-3 h-1.5 w-full bg-slate-800 rounded-full overflow-hidden">
            <div className="h-full bg-blue-500 w-3/4"></div>
          </div>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
