import React from 'react';
import { 
  Users, 
  Construction, 
  Activity, 
  Clock, 
  TrendingUp,
  MapPin,
  ArrowUpRight,
  ArrowDownRight,
  MoreHorizontal
} from 'lucide-react';
import { motion } from 'motion/react';
import { AreaChart, Area, ResponsiveContainer } from 'recharts';
import { MOCK_SITES, MOCK_WORKERS } from '../constants';
import { WorkLog } from '../types';

const chartData = [
  { val: 40 }, { val: 45 }, { val: 42 }, { val: 50 }, { val: 48 }, { val: 52 }, { val: 55 }
];

interface DashboardProps {
  logs: WorkLog[];
}

export function Dashboard({ logs }: DashboardProps) {
  const pendingLogsCount = logs.filter(l => l.status === 'submitted').length;
  
  const stats = [
    { label: 'Total Manpower', value: '1,284', icon: Users, change: '+12%', positive: true },
    { label: 'Active Sites', value: '18', icon: Construction, change: '0%', positive: true },
    { label: 'Equipment Utility', value: '84%', icon: Activity, change: '+4.2%', positive: true, chart: true },
    { label: 'Pending Logs', value: pendingLogsCount.toString(), icon: Clock, change: `-12%`, positive: true },
  ];
  return (
    <div className="space-y-8">
      <header>
        <h1 className="font-display text-2xl font-bold text-gray-900">Project Overview</h1>
        <p className="text-gray-500">Real-time status of all active sites and resources.</p>
      </header>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, idx) => (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1 }}
            key={stat.label}
            className="bg-white p-6 rounded-3xl border border-gray-100 shadow-subtle group hover:border-primary-200 transition-all overflow-hidden relative"
          >
            <div className="flex justify-between items-start mb-4 relative z-10">
              <div className="p-2 bg-gray-50 rounded-xl group-hover:bg-primary-50 group-hover:text-primary-500 transition-colors">
                <stat.icon size={20} />
              </div>
              <div className={`flex items-center gap-1 text-[10px] font-bold px-2 py-1 rounded-full ${
                stat.positive ? 'bg-green-50 text-green-600' : 'bg-red-50 text-red-600'
              }`}>
                {stat.positive ? <ArrowUpRight size={10} /> : <ArrowDownRight size={10} />}
                {stat.change}
              </div>
            </div>
            <div className="space-y-1 relative z-10">
              <p className="text-xs font-medium text-gray-400 uppercase tracking-widest">{stat.label}</p>
              <p className="text-3xl font-bold font-display tracking-tight">{stat.value}</p>
            </div>

            {stat.chart && (
              <div className="absolute inset-x-0 bottom-0 h-12 opacity-30 group-hover:opacity-50 transition-opacity">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={chartData}>
                    <Area type="monotone" dataKey="val" stroke="#4fbc16" fill="#4fbc16" strokeWidth={2} />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            )}
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Active Sites */}
        <div className="lg:col-span-2 space-y-4">
          <div className="flex items-center justify-between px-2">
            <h2 className="font-display font-bold text-lg">Site Activity Overview</h2>
            <button className="text-xs text-primary-600 font-bold uppercase tracking-widest hover:underline">View All Sites</button>
          </div>
          <div className="bg-white rounded-3xl border border-gray-100 shadow-card overflow-hidden">
            <table className="w-full text-left">
              <thead>
                <tr className="bg-gray-50 border-b border-gray-100">
                  <th className="px-6 py-4 text-[10px] font-bold text-gray-400 uppercase tracking-wider">Site Name</th>
                  <th className="px-6 py-4 text-[10px] font-bold text-gray-400 uppercase tracking-wider">Manpower</th>
                  <th className="px-6 py-4 text-[10px] font-bold text-gray-400 uppercase tracking-wider">Equip.</th>
                  <th className="px-6 py-4 text-[10px] font-bold text-gray-400 uppercase tracking-wider">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {MOCK_SITES.map((site) => (
                  <tr key={site.id} className="hover:bg-gray-50/50 transition-colors cursor-pointer group">
                    <td className="px-6 py-4">
                      <div className="flex flex-col">
                        <span className="font-bold text-gray-900 group-hover:text-primary-600 transition-colors">{site.name}</span>
                        <span className="text-xs text-gray-400">{site.location}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex -space-x-2">
                        {Array.from({ length: 3 }).map((_, i) => (
                          <div key={i} className="w-6 h-6 rounded-full border-2 border-white bg-gray-200 text-[8px] flex items-center justify-center font-bold">
                            {['JD', 'SM', 'RT'][i]}
                          </div>
                        ))}
                        <div className="w-6 h-6 rounded-full border-2 border-white bg-primary-50 text-primary-600 text-[8px] flex items-center justify-center font-bold">
                          +12
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-sm font-medium text-gray-600">6 units</td>
                    <td className="px-6 py-4">
                      <span className="inline-flex items-center px-2 py-0.5 rounded-md text-[10px] font-bold uppercase bg-green-50 text-green-700 tracking-wider">
                        {site.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Recent Logs & Alerts */}
        <div className="space-y-6">
          <div className="space-y-4">
             <h2 className="font-display font-bold text-lg px-2">Recent Logs</h2>
             <div className="bg-white rounded-3xl border border-gray-100 shadow-card divide-y divide-gray-50 min-h-[160px] flex flex-col">
               {logs.length === 0 ? (
                 <div className="flex-1 flex flex-col items-center justify-center text-center p-6 space-y-2 opacity-60">
                   <Clock className="text-gray-300" size={24} />
                   <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">No activity yet</p>
                 </div>
               ) : logs.slice(0, 3).map((log) => {
                 const worker = MOCK_WORKERS.find(w => w.id === log.workerId);
                 return (
                   <div key={log.id} className="p-4 flex items-center gap-3">
                     <div className="h-9 w-9 bg-primary-50 rounded-full flex items-center justify-center text-primary-600 font-bold text-xs shrink-0">
                       {worker?.name[0] || log.workerName[0]}
                     </div>
                     <div className="flex-1 min-w-0">
                       <p className="text-sm font-bold text-gray-900 truncate">{worker?.name || log.workerName}</p>
                       <p className="text-[10px] text-gray-500 truncate">{log.activityDescription || log.notes}</p>
                     </div>
                     <div className="text-right shrink-0">
                       <p className="text-xs font-bold text-gray-900">{log.hours}h</p>
                       <p className={`text-[9px] font-bold uppercase ${
                         log.status === 'approved' ? 'text-green-500' : 
                         log.status === 'rejected' ? 'text-red-500' : 'text-primary-500'
                       }`}>{log.status}</p>
                     </div>
                   </div>
                 );
               })}
             </div>
          </div>

          <div className="space-y-4">
            <h2 className="font-display font-bold text-lg px-2">System Alerts</h2>
            <div className="space-y-3">
              {[
                { type: 'maintenance', msg: 'CAT-320 due for service', time: '2h ago' },
                { type: 'overtime', msg: 'Threshold exceeded at Area B', time: '5h ago' },
              ].map((alert, i) => (
                <div key={i} className="bg-white p-4 rounded-2xl border border-gray-100 shadow-subtle flex gap-4 border-l-4 border-l-primary-500">
                  <div className="space-y-1 flex-1">
                    <p className="text-sm font-bold text-gray-900">{alert.msg}</p>
                    <p className="text-xs text-gray-400">{alert.time}</p>
                  </div>
                  <MoreHorizontal size={16} className="text-gray-300" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
