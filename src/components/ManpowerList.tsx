import React from 'react';
import { 
  Users, 
  Search, 
  Plus, 
  UserPlus, 
  Mail, 
  Phone, 
  MapPin,
  MoreVertical,
  Filter,
  X,
  Check,
  ChevronRight,
  Briefcase
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { MOCK_WORKERS, MOCK_SITES } from '../constants';
import { Worker } from '../types';

export function ManpowerList() {
  const [isModalOpen, setIsModalOpen] = React.useState(false);
  const [searchQuery, setSearchQuery] = React.useState('');
  const [selectedSite, setSelectedSite] = React.useState<string | 'all'>('all');

  const filteredWorkers = MOCK_WORKERS.filter(worker => {
    const matchesSearch = worker.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                         worker.trade.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesSite = selectedSite === 'all' || worker.currentSiteId === selectedSite;
    return matchesSearch && matchesSite;
  });

  return (
    <div className="space-y-8 relative">
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl font-bold text-gray-900">Manpower Management</h1>
          <p className="text-gray-500 text-sm">Manage site personnel, roles, and project assignments.</p>
        </div>
        <div className="flex items-center gap-3">
          <button className="flex items-center gap-2 px-4 py-2.5 bg-white border border-gray-200 rounded-xl text-sm font-medium hover:bg-gray-50 transition-all shadow-subtle">
            <Filter size={16} />
            Filter
          </button>
          <button 
            onClick={() => setIsModalOpen(true)}
            className="flex items-center gap-2 px-4 py-2.5 bg-primary-500 text-white rounded-xl text-sm font-bold hover:bg-primary-600 transition-all shadow-lg shadow-primary-500/20"
          >
            <UserPlus size={16} />
            Onboard Worker
          </button>
        </div>
      </header>

      {/* Filters Bar */}
      <div className="bg-white p-4 rounded-3xl border border-gray-100 shadow-subtle flex flex-col md:flex-row items-center gap-4">
        <div className="relative flex-1 w-full">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
          <input 
            type="text" 
            placeholder="Search by name, trade, or ID..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-gray-50/50 border border-transparent rounded-2xl py-3 pl-12 pr-4 focus:bg-white focus:border-primary-500 transition-all text-sm outline-none"
          />
        </div>
        <div className="h-8 w-px bg-gray-100 hidden md:block" />
        <div className="flex items-center gap-2 w-full md:w-auto overflow-x-auto scrollbar-hide pb-2 md:pb-0">
          <select 
            value={selectedSite}
            onChange={(e) => setSelectedSite(e.target.value)}
            className="bg-gray-50 border-none rounded-xl px-4 py-2.5 text-xs font-bold text-gray-600 outline-none focus:ring-2 focus:ring-primary-500/20"
          >
            <option value="all">All Sites</option>
            {MOCK_SITES.map(s => <option key={s.id} value={s.id}>{s.name}</option>)}
          </select>
          <div className="flex p-1 bg-gray-50 rounded-xl">
            <button className="px-3 py-1.5 text-[10px] font-bold rounded-lg bg-white shadow-sm text-primary-600 uppercase tracking-wider">Active</button>
            <button className="px-3 py-1.5 text-[10px] font-bold rounded-lg text-gray-400 uppercase tracking-wider">Leave</button>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-3xl border border-gray-100 shadow-card overflow-hidden">
        <table className="w-full text-left">
          <thead>
            <tr className="bg-gray-50/50 border-b border-gray-100">
              <th className="px-6 py-4 text-[10px] font-bold text-gray-400 uppercase tracking-widest">Worker</th>
              <th className="px-6 py-4 text-[10px] font-bold text-gray-400 uppercase tracking-widest">Trade / Role</th>
              <th className="px-6 py-4 text-[10px] font-bold text-gray-400 uppercase tracking-widest">Assignment</th>
              <th className="px-6 py-4 text-[10px] font-bold text-gray-400 uppercase tracking-widest">Status</th>
              <th className="px-6 py-4 text-[10px] font-bold text-gray-400 uppercase tracking-widest">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-50">
            {filteredWorkers.map((worker) => (
              <tr key={worker.id} className="hover:bg-gray-50/50 transition-colors group">
                <td className="px-6 py-5">
                  <div className="flex items-center gap-4">
                    <div className="h-10 w-10 rounded-full bg-primary-50 border border-primary-100 flex items-center justify-center text-primary-600 font-bold text-xs shrink-0">
                      {worker.name.split(' ').map(n => n[0]).join('')}
                    </div>
                    <div>
                      <span className="font-bold text-gray-900 group-hover:text-primary-600 transition-colors block">{worker.name}</span>
                      <span className="text-[10px] font-mono text-gray-400 uppercase">ID-00{worker.id.replace('w','')}</span>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-5">
                  <div className="flex items-center gap-2">
                    <div className="p-1.5 bg-gray-100 rounded-lg text-gray-500">
                      <Briefcase size={14} />
                    </div>
                    <span className="text-sm font-semibold text-gray-700">{worker.trade}</span>
                  </div>
                </td>
                <td className="px-6 py-5">
                  <div className="flex items-center gap-2 group/site cursor-pointer">
                    <MapPin size={14} className="text-primary-500" />
                    <div className="flex flex-col">
                      <span className="text-sm font-bold text-gray-700">{worker.currentSiteId ? MOCK_SITES.find(s => s.id === worker.currentSiteId)?.name : 'Unassigned'}</span>
                      <span className="text-[10px] font-medium text-primary-500 uppercase flex items-center gap-1 opacity-0 group-hover/site:opacity-100 transition-opacity">
                        Change <ChevronRight size={8} />
                      </span>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-5">
                  <span className={`inline-flex items-center px-2.5 py-1 rounded-lg text-[10px] font-bold uppercase tracking-wider ${
                    worker.status === 'active' ? 'bg-green-100 text-green-700' :
                    worker.status === 'on-leave' ? 'bg-orange-100 text-orange-700' : 'bg-gray-100 text-gray-700'
                  }`}>
                    {worker.status}
                  </span>
                </td>
                <td className="px-6 py-5">
                  <div className="flex items-center gap-2">
                    <button className="p-2 hover:bg-gray-100 rounded-xl text-gray-400 transition-colors">
                      <Mail size={16} />
                    </button>
                    <button className="p-2 hover:bg-primary-50 hover:text-primary-600 rounded-xl text-gray-400 transition-colors">
                      <MoreVertical size={16} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {filteredWorkers.length === 0 && (
          <div className="p-12 text-center space-y-3">
             <div className="w-16 h-16 bg-gray-50 rounded-full flex items-center justify-center mx-auto text-gray-300">
                <Users size={32} />
             </div>
             <p className="text-gray-500 font-medium">No workers found matching your search.</p>
          </div>
        )}
      </div>

      {/* Onboarding Modal */}
      <AnimatePresence>
        {isModalOpen && (
          <>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsModalOpen(false)}
              className="fixed inset-0 bg-black/20 backdrop-blur-sm z-[100]" 
            />
            <motion.div 
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed inset-y-0 right-0 w-full max-w-md bg-white shadow-2xl z-[101] flex flex-col"
            >
              <div className="p-6 border-b border-gray-100 flex items-center justify-between">
                <div>
                  <h2 className="font-display font-bold text-xl">Onboard New Worker</h2>
                  <p className="text-sm text-gray-500">Enter details to add to workforce registry.</p>
                </div>
                <button 
                  onClick={() => setIsModalOpen(false)}
                  className="p-2 hover:bg-gray-100 rounded-xl transition-colors"
                >
                  <X size={20} />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto p-6 space-y-6">
                <div className="space-y-4">
                   <div className="h-24 w-24 bg-gray-50 border-2 border-dashed border-gray-200 rounded-3xl mx-auto flex flex-col items-center justify-center text-gray-400 hover:border-primary-500 hover:text-primary-500 cursor-pointer transition-all">
                      <Plus size={24} />
                      <span className="text-[10px] font-bold mt-1 uppercase">Photo</span>
                   </div>

                   <div className="space-y-2">
                     <label className="text-xs font-bold text-gray-400 uppercase tracking-widest px-1">Full Name</label>
                     <input 
                      type="text" 
                      placeholder="e.g. John Doe"
                      className="w-full bg-gray-50 border-none rounded-2xl px-4 py-4 text-sm focus:ring-2 focus:ring-primary-500/20 outline-none"
                     />
                   </div>

                   <div className="grid grid-cols-2 gap-4">
                     <div className="space-y-2">
                       <label className="text-xs font-bold text-gray-400 uppercase tracking-widest px-1">Trade Category</label>
                       <select className="w-full bg-gray-50 border-none rounded-2xl px-4 py-4 text-sm focus:ring-2 focus:ring-primary-500/20 outline-none">
                         <option>Electrical</option>
                         <option>Civil</option>
                         <option>Plumbing</option>
                         <option>HSE / Safety</option>
                         <option>General</option>
                       </select>
                     </div>
                     <div className="space-y-2">
                       <label className="text-xs font-bold text-gray-400 uppercase tracking-widest px-1">Daily Rate ($)</label>
                       <input 
                        type="number" 
                        placeholder="0.00"
                        className="w-full bg-gray-50 border-none rounded-2xl px-4 py-4 text-sm focus:ring-2 focus:ring-primary-500/20 outline-none"
                       />
                     </div>
                   </div>

                   <div className="space-y-2">
                     <label className="text-xs font-bold text-gray-400 uppercase tracking-widest px-1">Initial Project Assignment</label>
                     <select className="w-full bg-gray-50 border-none rounded-2xl px-4 py-4 text-sm focus:ring-2 focus:ring-primary-500/20 outline-none">
                       <option value="">Unassigned (Inventory)</option>
                       {MOCK_SITES.map(s => <option key={s.id} value={s.id}>{s.name}</option>)}
                     </select>
                   </div>

                   <div className="space-y-2">
                     <label className="text-xs font-bold text-gray-400 uppercase tracking-widest px-1">Contact Number</label>
                     <div className="relative">
                        <Phone size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
                        <input 
                          type="tel" 
                          placeholder="+1 555-0000"
                          className="w-full bg-gray-50 border-none rounded-2xl px-4 py-4 pl-12 text-sm focus:ring-2 focus:ring-primary-500/20 outline-none"
                        />
                     </div>
                   </div>
                </div>
              </div>

              <div className="p-6 border-t border-gray-100 flex gap-3">
                <button 
                  onClick={() => setIsModalOpen(false)}
                  className="flex-1 py-4 bg-gray-100 text-gray-600 font-bold rounded-2xl active:scale-[0.98] transition-all"
                >
                  Cancel
                </button>
                <button 
                  className="flex-[2] py-4 bg-primary-500 text-white font-bold rounded-2xl shadow-xl shadow-primary-500/30 flex items-center justify-center gap-2 active:scale-[0.98] transition-all"
                >
                  <Check size={18} />
                  Complete Onboarding
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}

