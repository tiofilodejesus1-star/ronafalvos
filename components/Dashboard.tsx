
import React from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';

const data = [
  { name: 'Mon', value: 400, views: 2400 },
  { name: 'Tue', value: 300, views: 1398 },
  { name: 'Wed', value: 200, views: 9800 },
  { name: 'Thu', value: 278, views: 3908 },
  { name: 'Fri', value: 189, views: 4800 },
  { name: 'Sat', value: 239, views: 3800 },
  { name: 'Sun', value: 349, views: 4300 },
];

const Dashboard: React.FC = () => {
  return (
    <div className="space-y-6">
      <header className="flex justify-between items-end">
        <div>
          <h2 className="text-3xl font-bold text-white mb-2">Azure Overview</h2>
          <p className="text-slate-400">Welcome back. Your blue-themed workspace is synchronized.</p>
        </div>
        <div className="bg-blue-600 hover:bg-blue-500 transition-colors px-4 py-2 rounded-lg cursor-pointer font-semibold shadow-lg shadow-blue-600/20">
          Export Data
        </div>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { label: 'Active Sessions', value: '1,284', trend: '+12%', color: 'text-blue-400' },
          { label: 'System Uptime', value: '99.9%', trend: '+0.1%', color: 'text-cyan-400' },
          { label: 'Resource Load', value: '42%', trend: '-5%', color: 'text-indigo-400' },
          { label: 'Tokens Remaining', value: '85k', trend: 'Stable', color: 'text-sky-400' },
        ].map((stat, i) => (
          <div key={i} className="bg-slate-800/50 border border-blue-900/30 p-6 rounded-2xl backdrop-blur-sm">
            <p className="text-slate-400 text-sm mb-1">{stat.label}</p>
            <div className="flex items-baseline gap-2">
              <h3 className={`text-2xl font-bold ${stat.color}`}>{stat.value}</h3>
              <span className="text-xs text-emerald-400 font-medium">{stat.trend}</span>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-slate-800/50 border border-blue-900/30 p-6 rounded-2xl backdrop-blur-sm h-[400px]">
          <h3 className="text-lg font-semibold text-blue-100 mb-6">Traffic Distribution</h3>
          <ResponsiveContainer width="100%" height="85%">
            <AreaChart data={data}>
              <defs>
                <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#1e293b" />
              <XAxis dataKey="name" stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} />
              <YAxis stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} />
              <Tooltip 
                contentStyle={{ backgroundColor: '#0f172a', border: '1px solid #1e3a8a', borderRadius: '8px' }}
                itemStyle={{ color: '#3b82f6' }}
              />
              <Area type="monotone" dataKey="views" stroke="#3b82f6" fillOpacity={1} fill="url(#colorValue)" strokeWidth={3} />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-slate-800/50 border border-blue-900/30 p-6 rounded-2xl backdrop-blur-sm h-[400px]">
          <h3 className="text-lg font-semibold text-blue-100 mb-6">Task Completion</h3>
          <ResponsiveContainer width="100%" height="85%">
            <BarChart data={data}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#1e293b" />
              <XAxis dataKey="name" stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} />
              <Tooltip 
                contentStyle={{ backgroundColor: '#0f172a', border: '1px solid #1e3a8a', borderRadius: '8px' }}
              />
              <Bar dataKey="value" fill="#60a5fa" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
