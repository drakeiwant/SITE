
import React from 'react';

interface AnalyticsProps {
  title: string;
  description: string;
}

const Analytics: React.FC<AnalyticsProps> = ({ title, description }) => {
  return (
    <div className="space-y-6">
      <div className="glass rounded-3xl p-10 border border-white/10 flex flex-col md:flex-row items-center gap-10">
        <div className="flex-1">
          <h2 className="text-3xl font-bold mb-4">{title}</h2>
          <p className="text-gray-400 mb-8 leading-relaxed text-lg">{description}</p>
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-white/5 p-4 rounded-2xl border border-white/5">
              <span className="text-[10px] text-gray-500 font-bold uppercase tracking-widest">Processing Speed</span>
              <p className="text-xl font-bold text-blue-400">12ms avg</p>
            </div>
            <div className="bg-white/5 p-4 rounded-2xl border border-white/5">
              <span className="text-[10px] text-gray-500 font-bold uppercase tracking-widest">Data Integrity</span>
              <p className="text-xl font-bold text-green-400">99.9%</p>
            </div>
          </div>
        </div>
        <div className="w-full md:w-1/3 aspect-square glass rounded-full border border-blue-500/20 flex items-center justify-center relative">
          <div className="absolute inset-4 rounded-full border border-dashed border-gray-700 animate-[spin_20s_linear_infinite]"></div>
          <div className="text-center z-10">
             <span className="text-5xl font-black text-white">01</span>
             <p className="text-[10px] text-gray-500 font-bold uppercase mt-2">Core Engine Status</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { label: 'Active Streams', value: '42', status: 'Online' },
          { label: 'Intelligence Load', value: '28%', status: 'Stable' },
          { label: 'Secure Protocols', value: '1,209', status: 'Verified' },
          { label: 'Anomalies', value: '0', status: 'Optimal' },
        ].map((stat, i) => (
          <div key={i} className="glass p-6 rounded-2xl border border-white/10 hover:border-blue-500/40 transition-all cursor-default group">
            <span className="text-[10px] text-gray-500 font-bold uppercase tracking-widest group-hover:text-blue-400 transition-colors">{stat.label}</span>
            <div className="text-2xl font-bold my-1">{stat.value}</div>
            <div className="flex items-center space-x-2">
              <div className="w-1.5 h-1.5 rounded-full bg-green-500 shadow-[0_0_4px_#22c55e]"></div>
              <span className="text-[10px] font-medium text-gray-400 uppercase">{stat.status}</span>
            </div>
          </div>
        ))}
      </div>

      <div className="glass rounded-3xl p-8 border border-white/10 min-h-[300px] flex items-center justify-center text-gray-500 italic">
        <div className="text-center max-w-sm">
          <svg className="w-12 h-12 mx-auto mb-4 opacity-20" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" /></svg>
          <p className="text-sm">Additional analytical projections are currently being generated based on real-time organizational behaviors.</p>
        </div>
      </div>
    </div>
  );
};

export default Analytics;
