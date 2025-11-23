import React, { useState, useEffect } from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, LineChart, Line } from 'recharts';
import { GlobalStore } from '../services/mockApi';

const USAGE_DATA = [
  { day: 'Mon', generations: 120, cost: 24 },
  { day: 'Tue', generations: 145, cost: 29 },
  { day: 'Wed', generations: 200, cost: 40 },
  { day: 'Thu', generations: 180, cost: 36 },
  { day: 'Fri', generations: 250, cost: 50 },
  { day: 'Sat', generations: 310, cost: 62 },
  { day: 'Sun', generations: 290, cost: 58 },
];

export const Admin: React.FC = () => {
  const [stats, setStats] = useState({ totalGenerations: 0, creditsUsed: 0 });

  useEffect(() => {
    setStats(GlobalStore.getStats());
  }, []);

  return (
    <div className="container mx-auto px-4 py-8 max-w-6xl">
      <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-8">Admin Dashboard</h1>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-10">
        <div className="bg-white dark:bg-gray-800 rounded-xl p-6 border border-gray-200 dark:border-gray-700 shadow-sm">
          <p className="text-gray-500 dark:text-gray-400 text-sm font-medium uppercase">Total Users</p>
          <p className="text-3xl font-bold text-gray-900 dark:text-white mt-2">24.5k</p>
          <p className="text-emerald-600 dark:text-emerald-400 text-sm mt-1">+12% this week</p>
        </div>
        <div className="bg-white dark:bg-gray-800 rounded-xl p-6 border border-gray-200 dark:border-gray-700 shadow-sm">
          <p className="text-gray-500 dark:text-gray-400 text-sm font-medium uppercase">Images Generated</p>
          <p className="text-3xl font-bold text-gray-900 dark:text-white mt-2">{stats.totalGenerations.toLocaleString()}</p>
          <p className="text-emerald-600 dark:text-emerald-400 text-sm mt-1">+8% this week</p>
        </div>
        <div className="bg-white dark:bg-gray-800 rounded-xl p-6 border border-gray-200 dark:border-gray-700 shadow-sm">
          <p className="text-gray-500 dark:text-gray-400 text-sm font-medium uppercase">Credits Used</p>
          <p className="text-3xl font-bold text-gray-900 dark:text-white mt-2">{stats.creditsUsed.toLocaleString()}</p>
          <p className="text-gray-500 dark:text-gray-500 text-sm mt-1">Est. Value $490</p>
        </div>
        <div className="bg-white dark:bg-gray-800 rounded-xl p-6 border border-gray-200 dark:border-gray-700 shadow-sm">
          <p className="text-gray-500 dark:text-gray-400 text-sm font-medium uppercase">Avg. Latency</p>
          <p className="text-3xl font-bold text-gray-900 dark:text-white mt-2">3.2s</p>
          <p className="text-indigo-600 dark:text-indigo-400 text-sm mt-1">Optimal</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Chart 1: Daily Generations */}
        <div className="bg-white dark:bg-gray-900/50 p-6 rounded-xl border border-gray-200 dark:border-gray-800 shadow-sm">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-6">Daily Generations</h3>
          <div className="h-80 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={USAGE_DATA}>
                <CartesianGrid strokeDasharray="3 3" stroke="#374151" className="opacity-30 dark:opacity-100" />
                <XAxis dataKey="day" stroke="#9ca3af" />
                <YAxis stroke="#9ca3af" />
                <Tooltip 
                  contentStyle={{ backgroundColor: 'var(--tw-colors-gray-800)', border: '1px solid #374151' }} 
                  itemStyle={{ color: '#fff' }}
                />
                <Bar dataKey="generations" fill="#6366f1" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Chart 2: Cost Analysis */}
        <div className="bg-white dark:bg-gray-900/50 p-6 rounded-xl border border-gray-200 dark:border-gray-800 shadow-sm">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-6">Cost Analysis ($)</h3>
          <div className="h-80 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={USAGE_DATA}>
                <CartesianGrid strokeDasharray="3 3" stroke="#374151" className="opacity-30 dark:opacity-100" />
                <XAxis dataKey="day" stroke="#9ca3af" />
                <YAxis stroke="#9ca3af" />
                <Tooltip 
                  contentStyle={{ backgroundColor: 'var(--tw-colors-gray-800)', border: '1px solid #374151' }} 
                  itemStyle={{ color: '#fff' }}
                />
                <Line type="monotone" dataKey="cost" stroke="#10b981" strokeWidth={3} dot={{r: 4}} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
};