import React from 'react';
import { MapPin, Users, Plus, Search, Filter, MoreVertical, Building as BuildIcon } from 'lucide-react';
import { MOCK_SITES } from '../constants';

export function SitesList() {
  return (
    <div className="space-y-8">
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl font-bold text-gray-900">Project Sites</h1>
          <p className="text-gray-500">Manage all construction locations and assigned staff.</p>
        </div>
        <div className="flex items-center gap-3">
          <button className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 rounded-xl text-sm font-medium hover:bg-gray-50 transition-all shadow-subtle">
            <Filter size={16} />
            Filter
          </button>
          <button className="flex items-center gap-2 px-4 py-2 bg-primary-500 text-white rounded-xl text-sm font-bold hover:bg-primary-600 transition-all shadow-lg shadow-primary-500/20">
            <Plus size={16} />
            Create New Site
          </button>
        </div>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {MOCK_SITES.map((site) => (
          <div key={site.id} className="bg-white rounded-3xl border border-gray-100 shadow-subtle overflow-hidden flex flex-col group hover:border-primary-100 transition-all">
            <div className="h-32 bg-primary-50 flex items-center justify-center relative overflow-hidden">
               {/* Decorative background */}
               <div className="absolute inset-0 opacity-10 flex flex-wrap gap-4 p-4 grayscale">
                  {Array.from({ length: 8 }).map((_, i) => (
                    <MapPin key={i} size={40} />
                  ))}
               </div>
               <div className="z-10 bg-white/80 backdrop-blur-sm p-4 rounded-2xl shadow-sm border border-white/50">
                  <MapPin size={32} className="text-primary-500" />
               </div>
               <div className={`absolute top-4 right-4 px-2 py-1 rounded-md text-[10px] font-bold uppercase tracking-wider ${
                 site.status === 'active' ? 'bg-green-500 text-white' : 'bg-gray-400 text-white'
               }`}>
                 {site.status}
               </div>
            </div>
            
            <div className="p-6 space-y-4">
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="font-bold text-gray-900 group-hover:text-primary-600 transition-colors">{site.name}</h3>
                  <p className="text-sm text-gray-500 mt-0.5">{site.location}</p>
                </div>
                <button className="p-1 hover:bg-gray-50 rounded text-gray-400">
                  <MoreVertical size={18} />
                </button>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="bg-gray-50 p-3 rounded-2xl">
                  <p className="text-[10px] uppercase font-bold text-gray-400 tracking-wider mb-1">Staffing</p>
                  <div className="flex items-center gap-1.5 text-sm font-bold">
                    <Users size={14} className="text-primary-500" />
                    <span>24 / 40</span>
                  </div>
                </div>
                <div className="bg-gray-50 p-3 rounded-2xl">
                  <p className="text-[10px] uppercase font-bold text-gray-400 tracking-wider mb-1">Progress</p>
                  <div className="flex items-center gap-1.5 text-sm font-bold">
                    <div className="flex-1 h-1.5 bg-gray-200 rounded-full overflow-hidden">
                      <div className="h-full bg-primary-500 rounded-full" style={{ width: '65%' }} />
                    </div>
                    <span className="text-xs">65%</span>
                  </div>
                </div>
              </div>

              <button className="w-full py-2 text-xs font-bold bg-gray-100 text-gray-600 rounded-xl hover:bg-gray-200 transition-all uppercase tracking-widest mt-2">
                Open Site Dashboard
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
