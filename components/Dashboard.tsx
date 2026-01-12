
import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area } from 'recharts';

const data = [
  { name: 'Mon', tasks: 12, efficiency: 85 },
  { name: 'Tue', tasks: 19, efficiency: 88 },
  { name: 'Wed', tasks: 15, efficiency: 92 },
  { name: 'Thu', tasks: 22, efficiency: 90 },
  { name: 'Fri', tasks: 18, efficiency: 95 },
];

const Dashboard: React.FC = () => {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      {/* Welcome Card */}
      <div className="lg:col-span-2 glass rounded-3xl p-8 border border-white/10 relative overflow-hidden">
        <div className="relative z-10">
          <h2 className="text-4xl font-light mb-4">Good morning, <span className="font-bold text-blue-400">Admin</span>.</h2>
          <p className="text-gray-400 max-w-md mb-8 leading-relaxed">
            Your automated business support engine has processed <span className="text-white font-medium">142 tickets</span> today with a 98.4% accuracy rate.
          </p>
          <div className="flex space-x-4">
            <button className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl font-medium transition-all shadow-lg shadow-blue-500/20">
              New Report
            </button>
            <button className="bg-white/5 hover:bg-white/10 text-white px-6 py-3 rounded-xl font-medium border border-white/10 transition-all">
              Team Sync
            </button>
          </div>
        </div>
        <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500/10 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/2"></div>
      </div>

      {/* Quick Stats */}
      <div className="glass rounded-3xl p-8 border border-white/10 flex flex-col justify-center">
        <span className="text-gray-400 text-sm font-medium uppercase tracking-widest mb-2">Total Efficiency</span>
        <div className="text-6xl font-bold mb-4 tracking-tight">96.8%</div>
        <div className="flex items-center text-green-400 text-sm font-medium">
          <svg className="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M12 7a1 1 0 110-2h5a1 1 0 011 1v5a1 1 0 11-2 0V8.414l-4.293 4.293a1 1 0 01-1.414 0L8 10.414l-4.293 4.293a1 1 0 01-1.414-1.414l5-5a1 1 0 011.414 0L11 10.586 14.586 7H12z" clipRule="evenodd" /></svg>
          <span>+4.2% from last week</span>
        </div>
      </div>

      {/* Charts Section */}
      <div className="lg:col-span-2 glass rounded-3xl p-8 border border-white/10 h-[400px]">
        <h3 className="text-lg font-semibold mb-6 flex items-center">
          <span className="w-1.5 h-1.5 bg-blue-500 rounded-full mr-2"></span>
          Operational Throughput
        </h3>
        <ResponsiveContainer width="100%" height="85%">
          <AreaChart data={data}>
            <defs>
              <linearGradient id="colorTasks" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3}/>
                <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#1f2937" />
            <XAxis dataKey="name" stroke="#6b7280" axisLine={false} tickLine={false} />
            <YAxis stroke="#6b7280" axisLine={false} tickLine={false} />
            <Tooltip 
              contentStyle={{ background: '#111827', border: '1px solid #374151', borderRadius: '12px', color: '#f9fafb' }}
              itemStyle={{ color: '#3b82f6' }}
            />
            <Area type="monotone" dataKey="tasks" stroke="#3b82f6" strokeWidth={3} fillOpacity={1} fill="url(#colorTasks)" />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      {/* Task List */}
      <div className="glass rounded-3xl p-8 border border-white/10">
        <h3 className="text-lg font-semibold mb-6">Real-time Activity</h3>
        <div className="space-y-6">
          {[
            { label: 'Policy Update Summary', time: '2m ago', color: 'blue' },
            { label: 'Contract Sentiment Analysis', time: '14m ago', color: 'purple' },
            { label: 'Q3 Vendor Research', time: '1h ago', color: 'green' },
            { label: 'Travel Expense Validation', time: '3h ago', color: 'indigo' },
          ].map((task, i) => (
            <div key={i} className="flex items-start justify-between">
              <div className="flex items-start space-x-3">
                <div className={`mt-1.5 w-2 h-2 rounded-full bg-${task.color}-500 shadow-[0_0_8px_rgba(59,130,246,0.6)]`}></div>
                <div>
                  <p className="text-sm font-medium text-gray-200">{task.label}</p>
                  <p className="text-[10px] text-gray-500 uppercase font-bold tracking-tighter">SUCCESSFUL EXECUTION</p>
                </div>
              </div>
              <span className="text-[10px] text-gray-500 font-medium">{task.time}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
