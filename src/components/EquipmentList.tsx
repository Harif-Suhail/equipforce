import React from 'react';
import { 
  Search, 
  Filter, 
  Plus, 
  MoreHorizontal, 
  AlertTriangle, 
  PenTool as Tool, 
  Truck, 
  Car, 
  QrCode, 
  Download, 
  Maximize2,
  Box,
  Wrench,
  History,
  X,
  Check,
  MapPin,
  Maximize
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { MOCK_EQUIPMENT, MOCK_SITES } from '../constants';
import { Equipment } from '../types';

const categoryIcons = {
  Heavy: Truck,
  Light: Tool,
  Tool: Tool,
  Vehicle: Car
};

export function EquipmentList() {
  const [isModalOpen, setIsModalOpen] = React.useState(false);
  const [selectedAsset, setSelectedAsset] = React.useState<Equipment | null>(null);

  return (
    <div className="space-y-8 relative">
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl font-bold text-gray-900">Heavy Assets & Tools</h1>
          <p className="text-gray-500 text-sm">Real-time tracking of 124 units across all project sites.</p>
        </div>
        <div className="flex items-center gap-3">
          <button className="flex items-center gap-2 px-4 py-2.5 bg-white border border-gray-200 rounded-xl text-sm font-medium hover:bg-gray-50 transition-all shadow-subtle group">
            <QrCode size={18} className="text-primary-500 group-hover:scale-110 transition-transform" />
            <span className="hidden sm:inline">Scan QR</span>
          </button>
          <button 
            onClick={() => setIsModalOpen(true)}
            className="flex items-center gap-2 px-4 py-2.5 bg-primary-500 text-white rounded-xl text-sm font-bold hover:bg-primary-600 transition-all shadow-lg shadow-primary-500/20"
          >
            <Plus size={18} />
            Add Equipment
          </button>
        </div>
      </header>

      {/* Grid of Equipment */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {MOCK_EQUIPMENT.map((item) => {
          const Icon = categoryIcons[item.category] || Tool;
          const site = MOCK_SITES.find(s => s.id === item.currentSiteId);

          return (
            <motion.div 
              layout
              key={item.id} 
              className="bg-white rounded-3xl border border-gray-100 shadow-subtle overflow-hidden flex flex-col group hover:border-primary-100 transition-all"
            >
              <div className="h-44 bg-gray-100 flex items-center justify-center overflow-hidden relative">
                <img 
                  src={`https://www.equipmentjournal.com/wp-content/uploads/2018/11/Cat-336-HEX-night-QG7A4233.jpg`}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  alt={item.name}
                />
                
                {/* Status Badge */}
                <div className={`absolute top-4 left-4 px-3 py-1.5 rounded-xl text-[10px] font-bold uppercase tracking-wider shadow-sm backdrop-blur-md border ${
                  item.status === 'available' ? 'bg-green-500/90 text-white border-green-400' :
                  item.status === 'in-use' ? 'bg-blue-500/90 text-white border-blue-400' :
                  item.status === 'maintenance' ? 'bg-orange-500/90 text-white border-orange-400' : 'bg-red-500/90 text-white border-red-400'
                }`}>
                  {item.status.replace('-', ' ')}
                </div>

                {/* QR Hover Action */}
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-3">
                   <button 
                    onClick={() => setSelectedAsset(item)}
                    className="p-3 bg-white text-gray-900 rounded-2xl hover:bg-primary-500 hover:text-white transition-all shadow-xl"
                   >
                     <QrCode size={20} />
                   </button>
                   <button className="p-3 bg-white text-gray-900 rounded-2xl hover:bg-primary-500 hover:text-white transition-all shadow-xl">
                     <Maximize2 size={20} />
                   </button>
                </div>
              </div>
              
              <div className="p-6 space-y-5">
                <div className="flex justify-between items-start">
                  <div className="space-y-1">
                    <h3 className="font-bold text-gray-900 leading-tight group-hover:text-primary-600 transition-colors">{item.name}</h3>
                    <div className="flex items-center gap-2">
                       <span className="text-[10px] bg-gray-50 text-gray-500 px-1.5 py-0.5 rounded font-mono font-bold uppercase tracking-tight">{item.category}</span>
                       <span className="text-[10px] text-gray-400 font-medium">SN: {item.serialNumber}</span>
                    </div>
                  </div>
                  <div className="p-2.5 bg-gray-50 rounded-xl text-gray-400">
                    <Icon size={18} />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="bg-gray-50 p-3 rounded-2xl space-y-1">
                    <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest flex items-center gap-1">
                      <MapPin size={10} /> Location
                    </p>
                    <p className="text-xs font-bold text-gray-700 truncate">{site ? site.name : 'Central Hub'}</p>
                  </div>
                  <div className="bg-gray-50 p-3 rounded-2xl space-y-1">
                    <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest flex items-center gap-1">
                      <History size={10} /> Last Insp.
                    </p>
                    <p className="text-xs font-bold text-gray-700">12 Apr 2024</p>
                  </div>
                </div>

                <div className="pt-2 flex gap-2">
                  <button className="flex-1 h-10 bg-gray-50 text-gray-600 text-xs font-bold rounded-xl hover:bg-gray-100 transition-colors uppercase tracking-widest">Details</button>
                  <button className="flex-1 h-10 bg-primary-50 text-primary-600 text-xs font-bold rounded-xl hover:bg-primary-100 transition-colors uppercase tracking-widest">Relocate</button>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Fixed QR Code View Modal */}
      <AnimatePresence>
        {selectedAsset && (
          <div className="fixed inset-0 z-[200] flex items-center justify-center p-6">
            <motion.div 
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              onClick={() => setSelectedAsset(null)}
              className="absolute inset-0 bg-gray-900/40 backdrop-blur-md"
            />
            <motion.div 
              initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.9, opacity: 0 }}
              className="relative w-full max-w-sm bg-white rounded-[40px] shadow-2xl p-8 space-y-8"
            >
              <div className="text-center space-y-2">
                <h2 className="font-display font-bold text-xl">{selectedAsset.name}</h2>
                <p className="text-sm text-gray-400 uppercase tracking-widest font-bold">Digital Identity Label</p>
              </div>

              <div className="aspect-square bg-gray-50 rounded-[32px] border-4 border-gray-100 flex items-center justify-center relative p-6">
                 {/* Mock QR Content */}
                 <div className="w-full h-full relative">
                    <QrCode size="100%" className="text-gray-900 opacity-20 absolute inset-0" strokeWidth={0.5} />
                    <div className="absolute inset-0 grid grid-cols-6 grid-rows-6 gap-2">
                       {Array.from({ length: 36 }).map((_, i) => (
                         <div key={i} className={`rounded-sm ${(i * 3) % 7 === 0 ? 'bg-gray-900' : 'bg-transparent'}`} />
                       ))}
                    </div>
                    {/* Centered Logo */}
                    <div className="absolute inset-0 flex items-center justify-center">
                       <div className="w-12 h-12 bg-white rounded-xl shadow-lg border border-gray-100 flex items-center justify-center">
                          <Truck className="text-primary-500" size={24} />
                       </div>
                    </div>
                 </div>
              </div>

              <div className="space-y-3 pt-4 text-center">
                 <p className="text-xs text-gray-400 font-medium">Scan this code with the EquipForce app to log maintenance or check-in.</p>
                 <button className="w-full h-14 bg-primary-500 text-white rounded-2xl font-bold flex items-center justify-center gap-3 shadow-xl shadow-primary-500/20 active:scale-95 transition-all">
                   <Download size={20} />
                   Download Asset QR
                 </button>
                 <button 
                  onClick={() => setSelectedAsset(null)}
                  className="w-full h-14 bg-gray-100 text-gray-500 rounded-2xl font-bold active:scale-95 transition-all"
                 >
                   Close
                 </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Add Equipment Modal */}
      <AnimatePresence>
        {isModalOpen && (
          <>
            <motion.div 
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              onClick={() => setIsModalOpen(false)}
              className="fixed inset-0 bg-black/20 backdrop-blur-sm z-[150]" 
            />
            <motion.div 
              initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed inset-y-0 right-0 w-full max-w-md bg-white shadow-2xl z-[151] flex flex-col"
            >
              <div className="p-6 border-b border-gray-100 flex items-center justify-between">
                <div>
                  <h2 className="font-display font-bold text-xl">Onboard Equipment</h2>
                  <p className="text-sm text-gray-500">Register new units to the fleet.</p>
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
                   <div className="h-40 bg-gray-50 border-2 border-dashed border-gray-200 rounded-3xl mx-auto flex flex-col items-center justify-center text-gray-400 hover:border-primary-500 hover:text-primary-500 cursor-pointer transition-all">
                      <Plus size={32} />
                      <span className="text-xs font-bold mt-2 uppercase tracking-widest">Asset Photo</span>
                   </div>

                   <div className="space-y-2">
                     <label className="text-xs font-bold text-gray-400 uppercase tracking-widest px-1">Equipment Name</label>
                     <input 
                      type="text" 
                      placeholder="e.g. Komatsu PC210-10"
                      className="w-full bg-gray-50 border-none rounded-2xl px-4 py-4 text-sm focus:ring-2 focus:ring-primary-500/20 outline-none"
                     />
                   </div>

                   <div className="grid grid-cols-2 gap-4">
                     <div className="space-y-2">
                       <label className="text-xs font-bold text-gray-400 uppercase tracking-widest px-1">Category</label>
                       <select className="w-full bg-gray-50 border-none rounded-2xl px-3 py-4 text-sm focus:ring-2 focus:ring-primary-500/20 outline-none">
                         <option>Heavy Machinery</option>
                         <option>Light Equipment</option>
                         <option>Hand Tools</option>
                         <option>Vehicles</option>
                       </select>
                     </div>
                     <div className="space-y-2">
                       <label className="text-xs font-bold text-gray-400 uppercase tracking-widest px-1">Serial Number</label>
                       <input 
                        type="text" 
                        placeholder="SN-XXXX"
                        className="w-full bg-gray-50 border-none rounded-2xl px-4 py-4 text-sm focus:ring-2 focus:ring-primary-500/20 outline-none"
                       />
                     </div>
                   </div>

                   <div className="space-y-2">
                     <label className="text-xs font-bold text-gray-400 uppercase tracking-widest px-1">Initial Location</label>
                     <select className="w-full bg-gray-50 border-none rounded-2xl px-3 py-4 text-sm focus:ring-2 focus:ring-primary-500/20 outline-none">
                       <option value="">Central Inventory</option>
                       {MOCK_SITES.map(s => <option key={s.id} value={s.id}>{s.name}</option>)}
                     </select>
                   </div>

                   <div className="bg-primary-50/50 p-5 rounded-3xl border border-primary-100 flex items-start gap-4">
                      <div className="p-2 bg-white rounded-xl shadow-sm text-primary-600">
                        <QrCode size={20} />
                      </div>
                      <div className="space-y-1">
                        <p className="text-xs font-bold text-gray-900">Digital Registry</p>
                        <p className="text-[10px] text-gray-500 leading-relaxed">A unique QR label will be generated automatically upon submission. Attach it to the asset chassis.</p>
                      </div>
                   </div>
                </div>
              </div>

              <div className="p-6 border-t border-gray-100 flex gap-3">
                <button 
                  onClick={() => setIsModalOpen(false)}
                  className="flex-1 py-4 bg-gray-100 text-gray-600 font-bold rounded-2xl active:scale-[0.98] transition-all"
                >
                  Discard
                </button>
                <button 
                  className="flex-[2] py-4 bg-primary-500 text-white font-bold rounded-2xl shadow-xl shadow-primary-500/30 flex items-center justify-center gap-2 active:scale-[0.98] transition-all"
                >
                  <Check size={18} />
                  Complete Registration
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
