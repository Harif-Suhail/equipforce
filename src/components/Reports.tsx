import React from 'react';
import { 
  Download, 
  Filter,
  Calendar,
  FileSpreadsheet,
  Users,
  Clock,
  TrendingUp,
  Search,
  ChevronDown,
  Building,
  PieChart as PieChartIcon
} from 'lucide-react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  Cell,
  PieChart,
  Pie
} from 'recharts';
import { MOCK_SITES, MOCK_WORKERS } from '../constants';

const activityBreakdown = [
  { name: 'Electrical Work', hours: 450, color: '#4fbc16' },
  { name: 'Civil/Structural', hours: 320, color: '#3c9c10' },
  { name: 'Site Clearing', hours: 180, color: '#2f7a10' },
  { name: 'Equipment Maint.', hours: 90, color: '#93d479' },
];

const reportData = [
  { id: 1, worker: 'John Doe', site: 'Skyline Plaza', normal: 160, overtime: 12, total: 172, status: 'Verified' },
  { id: 2, worker: 'Sarah Miller', site: 'Green Valley', normal: 152, overtime: 8, total: 160, status: 'Verified' },
  { id: 3, worker: 'Robert Taylor', site: 'Skyline Plaza', normal: 168, overtime: 24, total: 192, status: 'Verified' },
  { id: 4, worker: 'Mike Johnson', site: 'Harbor Terminal', normal: 140, overtime: 0, total: 140, status: 'Pending' },
];

export function Reports() {
  const [dateRange, setDateRange] = React.useState('Current Month');
  const [selectedSite, setSelectedSite] = React.useState('All Sites');

  return (
    <div className="space-y-8 pb-12">
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl font-bold text-gray-900">Business Reports</h1>
          <p className="text-sm text-gray-500">Aggregated manpower and activity analytics for payroll and billing.</p>
        </div>
        <div className="flex items-center gap-3">
          <button className="flex items-center gap-2 px-4 py-2.5 bg-white border border-gray-200 rounded-xl text-sm font-bold text-gray-700 hover:bg-gray-50 transition-all shadow-subtle border-green-100/50">
            <FileSpreadsheet size={16} className="text-green-600" />
            Export Excel
          </button>
          <button className="flex items-center gap-2 px-4 py-2.5 bg-primary-500 text-white rounded-xl text-sm font-bold shadow-lg shadow-primary-500/20 hover:bg-primary-600 transition-all">
            <Download size={16} />
            Generate PDF
          </button>
        </div>
      </header>

      {/* Advanced Filters */}
      <div className="bg-white p-4 rounded-[32px] border border-gray-100 shadow-card flex flex-col lg:flex-row items-center gap-4">
        <div className="flex items-center gap-3 bg-gray-50 p-1.5 rounded-2xl w-full lg:w-auto">
          <div className="flex items-center gap-2 px-3 py-2 bg-white rounded-xl shadow-sm border border-gray-100 min-w-[160px]">
             <Calendar size={14} className="text-primary-500" />
             <span className="text-xs font-bold text-gray-700">{dateRange}</span>
          </div>
          <button className="p-2 hover:bg-white rounded-xl transition-all text-gray-400">
            <ChevronDown size={14} />
          </button>
        </div>

        <div className="flex items-center gap-3 bg-gray-50 p-1.5 rounded-2xl w-full lg:w-auto">
          <div className="flex items-center gap-2 px-3 py-2 bg-white rounded-xl shadow-sm border border-gray-100 min-w-[160px]">
             <Building size={14} className="text-primary-500" />
             <span className="text-xs font-bold text-gray-700">{selectedSite}</span>
          </div>
          <button className="p-2 hover:bg-white rounded-xl transition-all text-gray-400">
            <ChevronDown size={14} />
          </button>
        </div>

        <div className="relative flex-1 w-full lg:w-auto">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
          <input 
            type="text" 
            placeholder="Search workers or trades..."
            className="w-full bg-gray-50 border-none rounded-2xl py-3.5 pl-12 pr-4 text-xs font-medium focus:ring-2 focus:ring-primary-500/20 outline-none"
          />
        </div>

        <button className="p-3.5 bg-gray-50 text-gray-400 rounded-2xl hover:bg-gray-100 transition-all">
          <Filter size={18} />
        </button>
      </div>

      {/* Summary Row */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-subtle space-y-4">
           <div className="flex items-center justify-between">
              <div className="w-10 h-10 bg-primary-50 text-primary-600 rounded-xl flex items-center justify-center">
                <Clock size={20} />
              </div>
              <span className="text-[10px] font-bold text-green-500">+4% vs LW</span>
           </div>
           <div>
              <p className="text-[10px] uppercase font-bold text-gray-400 tracking-widest leading-none mb-1">Total Billing Hrs</p>
              <p className="text-2xl font-bold font-display">4,284.5h</p>
           </div>
        </div>

        <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-subtle space-y-4">
           <div className="flex items-center justify-between">
              <div className="w-10 h-10 bg-orange-50 text-orange-600 rounded-xl flex items-center justify-center">
                <TrendingUp size={20} />
              </div>
              <span className="text-[10px] font-bold text-orange-500">Peak Sat</span>
           </div>
           <div>
              <p className="text-[10px] uppercase font-bold text-gray-400 tracking-widest leading-none mb-1">Total Overtime</p>
              <p className="text-2xl font-bold font-display">184.2h</p>
           </div>
        </div>

        <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-subtle space-y-4">
           <div className="flex items-center justify-between">
              <div className="w-10 h-10 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center">
                <Users size={20} />
              </div>
              <span className="text-[10px] font-bold text-gray-400">12 Sites</span>
           </div>
           <div>
              <p className="text-[10px] uppercase font-bold text-gray-400 tracking-widest leading-none mb-1">Active Manpower</p>
              <p className="text-2xl font-bold font-display">152 Workers</p>
           </div>
        </div>

        <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-subtle space-y-4">
           <div className="flex items-center justify-between">
              <div className="w-10 h-10 bg-purple-50 text-purple-600 rounded-xl flex items-center justify-center">
                <PieChartIcon size={20} />
              </div>
              <span className="text-[10px] font-bold text-purple-500">Healthy</span>
           </div>
           <div>
              <p className="text-[10px] uppercase font-bold text-gray-400 tracking-widest leading-none mb-1">Project ROI</p>
              <p className="text-2xl font-bold font-display">88.4 / 100</p>
           </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Aggregated Table */}
        <div className="lg:col-span-2 bg-white rounded-[32px] border border-gray-100 shadow-card overflow-hidden h-fit">
          <div className="p-6 border-b border-gray-50 flex items-center justify-between">
            <h3 className="font-display font-bold">Aggregated Manpower Data</h3>
            <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Showing 24 of 152 records</span>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="bg-gray-50/50 border-b border-gray-100">
                  <th className="px-6 py-4 text-[10px] font-bold text-gray-400 uppercase tracking-widest">Worker / ID</th>
                  <th className="px-6 py-4 text-[10px] font-bold text-gray-400 uppercase tracking-widest">Site</th>
                  <th className="px-6 py-4 text-[10px] font-bold text-gray-400 uppercase tracking-widest text-center">Normal</th>
                  <th className="px-6 py-4 text-[10px] font-bold text-gray-400 uppercase tracking-widest text-center">OT</th>
                  <th className="px-6 py-4 text-[10px] font-bold text-gray-400 uppercase tracking-widest text-center">Total</th>
                  <th className="px-6 py-4"></th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50 text-sm">
                {reportData.map(row => (
                  <tr key={row.id} className="hover:bg-gray-50/50 transition-colors">
                    <td className="px-6 py-5">
                      <div className="flex flex-col">
                        <span className="font-bold text-gray-900">{row.worker}</span>
                        <span className="text-[10px] font-mono text-gray-400">#EID-0{row.id}92</span>
                      </div>
                    </td>
                    <td className="px-6 py-5">
                      <span className="text-xs font-semibold text-gray-600">{row.site}</span>
                    </td>
                    <td className="px-6 py-5 text-center font-medium text-gray-600">{row.normal}h</td>
                    <td className="px-6 py-5 text-center font-bold text-orange-500">{row.overtime}h</td>
                    <td className="px-6 py-5 text-center">
                      <span className="font-bold text-gray-900 border-b-2 border-primary-100">{row.total}h</span>
                    </td>
                    <td className="px-6 py-5 text-right">
                       <button className="text-[10px] font-bold text-primary-600 uppercase tracking-widest hover:underline">Details</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="p-4 bg-gray-50 text-center">
             <button className="text-xs font-bold text-gray-400 hover:text-primary-600 transition-colors uppercase tracking-widest">Load More Records</button>
          </div>
        </div>

        {/* Activity Breakdown Chart */}
        <div className="bg-white p-6 rounded-[32px] border border-gray-100 shadow-card space-y-6">
           <div className="flex justify-between items-center">
             <h3 className="font-display font-bold">Activity Breakdown</h3>
             <PieChartIcon size={18} className="text-primary-500" />
           </div>
           
           <div className="h-64 w-full">
             <ResponsiveContainer width="100%" height="100%">
               <PieChart>
                 <Pie
                   data={activityBreakdown}
                   cx="50%"
                   cy="50%"
                   innerRadius={60}
                   outerRadius={80}
                   paddingAngle={5}
                   dataKey="hours"
                 >
                   {activityBreakdown.map((entry, index) => (
                     <Cell key={`cell-${index}`} fill={entry.color} />
                   ))}
                 </Pie>
                 <Tooltip 
                  contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                 />
               </PieChart>
             </ResponsiveContainer>
           </div>

           <div className="space-y-3">
             {activityBreakdown.map(item => (
               <div key={item.name} className="flex items-center justify-between p-3 bg-gray-50 rounded-2xl">
                 <div className="flex items-center gap-3">
                    <div className="w-2 h-2 rounded-full" style={{ backgroundColor: item.color }} />
                    <span className="text-xs font-bold text-gray-600">{item.name}</span>
                 </div>
                 <span className="text-xs font-mono font-bold text-gray-400">{item.hours}h</span>
               </div>
             ))}
           </div>

           <div className="pt-4 border-t border-gray-50">
              <div className="flex items-center justify-between bg-primary-500 p-4 rounded-2xl text-white shadow-lg shadow-primary-500/20">
                 <div className="space-y-0.5">
                    <p className="text-[10px] font-bold uppercase tracking-widest opacity-80">Est. Labor Cost</p>
                    <p className="text-xl font-bold font-display">$12,842.00</p>
                 </div>
                 <TrendingUp size={24} className="opacity-50" />
              </div>
           </div>
        </div>
      </div>
    </div>
  );
}

