'use client';

import { useState } from 'react';
import { Search, Bell, Sun, Moon } from 'lucide-react';

export default function Header() {
  const [dark, setDark] = useState(true);

  return (
    <header className="flex items-center justify-between px-6 py-4 bg-gray-900 border-b border-gray-800">
      <div>
        <h1 className="text-xl font-bold text-white">Dashboard Overview</h1>
        <p className="text-sm text-gray-400">Welcome back, Jane! Here's what's happening.</p>
      </div>

      <div className="flex items-center gap-3">
        {/* Search */}
        <div className="hidden md:flex items-center gap-2 bg-gray-800 border border-gray-700 rounded-lg px-3 py-2">
          <Search size={16} className="text-gray-400" />
          <input
            type="text"
            placeholder="Search..."
            className="bg-transparent text-sm text-gray-100 placeholder-gray-500 outline-none w-40"
          />
        </div>

        {/* Dark Mode Toggle */}
        <button
          onClick={() => setDark(!dark)}
          className="w-9 h-9 rounded-lg bg-gray-800 border border-gray-700 flex items-center justify-center text-gray-400 hover:text-white transition-colors"
        >
          {dark ? <Sun size={16} /> : <Moon size={16} />}
        </button>

        {/* Notifications */}
        <button className="relative w-9 h-9 rounded-lg bg-gray-800 border border-gray-700 flex items-center justify-center text-gray-400 hover:text-white transition-colors">
          <Bell size={16} />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-indigo-500 rounded-full" />
        </button>

        {/* Avatar */}
        <div className="w-9 h-9 rounded-lg bg-indigo-600 flex items-center justify-center text-xs font-bold text-white">
          JD
        </div>
      </div>
    </header>
  );
}
