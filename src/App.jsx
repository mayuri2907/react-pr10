import React, { useState, useEffect } from 'react';

// Practical 10: Digital Clock Using useEffect
function App() {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timerID = setInterval(() => {
      setTime(new Date());
    }, 1000);

    return () => {
      clearInterval(timerID);
    };
  }, []);

  const formattedTime = time.toLocaleTimeString('en-US', {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: true,
  });

  const formattedDate = time.toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  return (
    <div className="min-h-screen bg-[#faf7f5] flex flex-col items-center justify-center p-4 text-[#2c1d11] font-sans selection:bg-[#e8dfd5]">
      <div className="w-full max-w-md bg-white rounded-3xl border border-[#e8dfd5] shadow-xl shadow-[#4a3525]/5 p-8 text-center transition-all duration-300 hover:shadow-2xl hover:shadow-[#4a3525]/10">
        
        {/* Header Badge */}
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#f4efe8] text-[#6e5340] border border-[#e2d7c9] text-xs font-semibold uppercase tracking-wider mb-4">
          <span className="w-2 h-2 rounded-full bg-[#8c6d53] animate-pulse"></span>
          Live Clock • Practical 10
        </div>

        <h1 className="text-3xl font-extrabold text-[#2c1d11] tracking-tight mb-1">
          Digital Clock
        </h1>
        <p className="text-sm text-[#6e5c4e] font-medium mb-8">
          Demonstrating <code className="text-[#5c402c] bg-[#f4efe8] px-1.5 py-0.5 rounded font-mono text-xs">useEffect</code> Hook & Lifecycle
        </p>

        {/* Clock Display Card */}
        <div className="bg-[#faf7f5] rounded-2xl p-6 mb-6 border border-[#eae1d5] shadow-inner">
          <p className="text-xs uppercase tracking-widest text-[#8c7361] font-semibold mb-3">
            Current Time
          </p>
          <div className="text-4xl sm:text-5xl font-mono font-bold tracking-wider text-[#3b2a1d]">
            {formattedTime}
          </div>
        </div>

        {/* Date Display Card */}
        <div className="bg-[#faf7f5]/60 rounded-xl p-4 border border-[#eae1d5]">
          <p className="text-xs uppercase tracking-widest text-[#8c7361] font-semibold mb-1">
            Current Date
          </p>
          <p className="text-base sm:text-lg font-medium text-[#2c1d11]">
            {formattedDate}
          </p>
        </div>

        {/* Practical Viva Note */}
        <div className="mt-8 pt-6 border-t border-[#eee7de] text-left bg-[#fcfaf7] -mx-8 -mb-8 p-6 rounded-b-3xl">
          <p className="text-xs font-bold uppercase tracking-wider text-[#8c7361] mb-2">
            React Concepts Used:
          </p>
          <ul className="text-xs text-[#6e5c4e] space-y-1.5 list-disc list-inside">
            <li><strong className="text-[#3b2a1d]">useState Hook:</strong> Stores live time object in state</li>
            <li><strong className="text-[#3b2a1d]">useEffect Hook:</strong> Starts <code className="text-[#5c402c] font-mono bg-[#f4efe8] px-1.5 py-0.5 rounded">setInterval</code> timer on mount</li>
            <li><strong className="text-[#3b2a1d]">Component Lifecycle:</strong> Cleans up with <code className="text-[#5c402c] font-mono bg-[#f4efe8] px-1.5 py-0.5 rounded">clearInterval</code> on unmount</li>
          </ul>
        </div>
      </div>
    </div>
  );
}

export default App;
