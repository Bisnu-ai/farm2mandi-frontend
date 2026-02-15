import React from 'react';

// Option 1: Gradient Logo with Icon
export function Logo1() {
  return (
    <div className="flex items-center gap-3">
      <div className="relative">
        {/* Leaf icon background */}
        <div className="absolute inset-0 bg-gradient-to-br from-green-400 to-emerald-600 rounded-lg blur-sm opacity-75"></div>
        <div className="relative bg-gradient-to-br from-green-500 to-emerald-700 p-2 rounded-lg">
          <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 24 24">
            <path d="M17 8C8 10 5.9 16.17 3.82 21.34l1.89.66.66-1.89L8 20c.01-2.34.58-4.63 1.67-6.67C11.11 10.82 13.3 9.12 16 8.5V7c-1.66.33-3.26.93-4.67 1.76C10.5 9.5 9.67 10.26 9 11.17 8.33 10.26 7.5 9.5 6.67 8.76 5.26 7.93 3.66 7.33 2 7v1.5c2.7.62 4.89 2.32 6.33 4.83C9.42 15.37 10 17.66 10.01 20l1.63.17.66 1.89 1.89-.66C12.1 16.17 10 10 1 8l-.34.94L2 10l1.34.94C5.87 9.34 8 6.83 8 4c0-2.21-1.79-4-4-4S0 1.79 0 4c0 1.85 1.27 3.41 3 3.86V9c-2.76 0-5 2.24-5 5h2c0-1.66 1.34-3 3-3s3 1.34 3 3h2c0-2.76-2.24-5-5-5V7.86c1.73-.45 3-2.01 3-3.86 0-2.21-1.79-4-4-4z"/>
          </svg>
        </div>
      </div>
      <div className="flex flex-col">
        <span className="text-2xl font-bold text-white leading-none">
          Farm<span className="text-green-300">2</span>Mandi
        </span>
        <span className="text-xs text-green-200 font-medium tracking-wide">Direct Trade</span>
      </div>
    </div>
  );
}

// Option 2: Modern Minimal Logo
export function Logo2() {
  return (
    <div className="flex items-center gap-2">
      <div className="flex items-center">
        <div className="w-10 h-10 bg-gradient-to-br from-green-400 via-emerald-500 to-green-600 rounded-xl flex items-center justify-center shadow-lg transform rotate-3">
          <span className="text-2xl font-black text-white transform -rotate-3">F2M</span>
        </div>
      </div>
      <div>
        <h1 className="text-xl font-bold text-white tracking-tight">
          Farm<span className="text-green-300">2</span>Mandi
        </h1>
      </div>
    </div>
  );
}

// Option 3: Badge Style Logo
export function Logo3() {
  return (
    <div className="relative">
      <div className="flex items-center gap-3 bg-green-700/30 px-4 py-2 rounded-full border-2 border-green-400/50 backdrop-blur-sm">
        <div className="flex items-center justify-center w-8 h-8 bg-gradient-to-br from-yellow-400 to-green-500 rounded-full">
          <span className="text-lg">🌾</span>
        </div>
        <span className="text-xl font-black text-white tracking-tight">
          Farm<span className="text-green-300 text-2xl">2</span>Mandi
        </span>
      </div>
    </div>
  );
}

// Option 4: Geometric Modern Logo
export function Logo4() {
  return (
    <div className="flex items-center gap-3">
      <div className="relative w-10 h-10">
        {/* Hexagon shape */}
        <svg viewBox="0 0 100 100" className="w-full h-full">
          <defs>
            <linearGradient id="hexGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#10b981" />
              <stop offset="100%" stopColor="#059669" />
            </linearGradient>
          </defs>
          <polygon 
            points="50 5, 95 27.5, 95 72.5, 50 95, 5 72.5, 5 27.5" 
            fill="url(#hexGradient)"
            stroke="#34d399"
            strokeWidth="2"
          />
          <text 
            x="50" 
            y="62" 
            textAnchor="middle" 
            fill="white" 
            fontSize="40" 
            fontWeight="bold"
          >
            F
          </text>
        </svg>
      </div>
      <div className="flex flex-col -space-y-1">
        <span className="text-2xl font-black text-white tracking-tighter">
          FARM<span className="text-green-300">2</span>MANDI
        </span>
        <div className="h-0.5 w-full bg-gradient-to-r from-green-400 to-transparent"></div>
      </div>
    </div>
  );
}

// Option 5: Animated Leaf Logo (with hover effect)
export function Logo5() {
  return (
    <div className="flex items-center gap-2 group cursor-pointer">
      <div className="relative">
        {/* Animated leaf */}
        <div className="w-12 h-12 bg-gradient-to-br from-green-400 to-emerald-600 rounded-2xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300">
          <svg className="w-7 h-7 text-white group-hover:rotate-12 transition-transform duration-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
          </svg>
        </div>
        <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-yellow-400 rounded-full border-2 border-green-800"></div>
      </div>
      <div className="flex flex-col">
        <span className="text-2xl font-bold text-white group-hover:text-green-200 transition-colors">
          Farm<span className="text-green-300">2</span>Mandi
        </span>
        <span className="text-xs text-green-300 font-semibold">🚜 → 🏪 Direct</span>
      </div>
    </div>
  );
}

// Option 6: Sleek Corporate Logo
export function Logo6() {
  return (
    <div className="flex items-center gap-3">
      <div className="flex items-center gap-1">
        <div className="w-2 h-10 bg-green-400 rounded-full"></div>
        <div className="w-2 h-14 bg-green-500 rounded-full"></div>
        <div className="w-2 h-10 bg-green-600 rounded-full"></div>
      </div>
      <div>
        <h1 className="text-2xl font-black text-white tracking-tight">
          FARM<span className="text-green-400 font-black">2</span>MANDI
        </h1>
        <div className="flex gap-1 mt-0.5">
          <div className="h-1 w-6 bg-green-400 rounded-full"></div>
          <div className="h-1 w-4 bg-green-500 rounded-full"></div>
          <div className="h-1 w-2 bg-green-600 rounded-full"></div>
        </div>
      </div>
    </div>
  );
}

// Option 7: Circular Badge Logo
export function Logo7() {
  return (
    <div className="flex items-center gap-3">
      <div className="relative w-12 h-12">
        {/* Outer circle */}
        <div className="absolute inset-0 bg-gradient-to-br from-green-400 to-emerald-600 rounded-full animate-pulse"></div>
        {/* Inner circle */}
        <div className="absolute inset-1 bg-green-800 rounded-full flex items-center justify-center">
          <span className="text-white font-black text-lg">F2M</span>
        </div>
      </div>
      <div className="flex flex-col">
        <span className="text-xl font-bold text-white">
          Farm<span className="text-green-300 text-2xl">2</span>Mandi
        </span>
        <span className="text-xs text-green-300 -mt-1">🌱 Fresh Connect</span>
      </div>
    </div>
  );
}

// Default export - Choose your favorite!
export default Logo5; // Change this to Logo1, Logo2, etc.