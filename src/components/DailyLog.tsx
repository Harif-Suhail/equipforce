import React from 'react';
import { 
  Plus, 
  MapPin, 
  Calendar, 
  Camera, 
  CheckCircle2,
  AlertCircle,
  Save,
  ChevronLeft,
  ChevronRight,
  Zap,
  HardHat,
  Droplets,
  Settings as Gear,
  Users as People,
  FileText,
  X
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { MOCK_SITES } from '../constants';
import { ActivityType } from '../types';

const ACTIVITIES = [
  { type: ActivityType.ELECTRICAL, icon: Zap, label: 'Electrical' },
  { type: ActivityType.CIVIL, icon: HardHat, label: 'Civil' },
  { type: ActivityType.MECHANICAL, icon: Gear, label: 'Mechanical' },
  { type: ActivityType.PLUMBING, icon: Droplets, label: 'Plumbing' },
  { type: ActivityType.GENERAL, icon: People, label: 'General' },
  { type: ActivityType.SUPERVISION, icon: FileText, label: 'Supervision' },
];

export function DailyLog() {
  const [isOffline] = React.useState(false);
  const [hours, setHours] = React.useState(8);
  const [overtime, setOvertime] = React.useState(0);
  const [selectedActivity, setSelectedActivity] = React.useState<ActivityType | null>(null);
  const [isSubmitted, setIsSubmitted] = React.useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
    setTimeout(() => setIsSubmitted(false), 3000);
  };

  return (
    <div className="max-w-md mx-auto pb-32">
      <AnimatePresence>
        {isSubmitted ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-white/90 backdrop-blur-sm"
          >
            <div className="bg-white p-8 rounded-3xl shadow-2xl border border-primary-100 text-center space-y-4">
              <div className="w-20 h-20 bg-primary-100 text-primary-600 rounded-full flex items-center justify-center mx-auto">
                <CheckCircle2 size={48} />
              </div>
              <h2 className="text-2xl font-bold font-display">Log Submitted!</h2>
              <p className="text-gray-500">Your daily report has been saved and sent for approval.</p>
              <button 
                onClick={() => setIsSubmitted(false)}
                className="w-full py-4 bg-primary-500 text-white rounded-2xl font-bold shadow-lg shadow-primary-500/20"
              >
                Done
              </button>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>

      <div className="mb-6 flex justify-between items-center px-2">
        <div className="space-y-1">
          <h1 className="font-display text-2xl font-bold text-gray-900">Work Entry</h1>
          <p className="text-sm text-gray-500 flex items-center gap-1">
            <Calendar size={14} className="text-primary-500" />
            {new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'short', day: 'numeric' })}
          </p>
        </div>
        {isOffline && (
          <div className="flex items-center gap-1 text-[10px] font-bold text-orange-600 bg-orange-50 px-2 py-1 rounded-full border border-orange-100">
            <AlertCircle size={12} />
            OFFLINE
          </div>
        )}
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Site Selection Card */}
        <div className="bg-white p-5 rounded-3xl border border-gray-100 shadow-subtle space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-gray-400 uppercase tracking-widest">Project Site</span>
            <span className="text-xs font-medium text-primary-600 bg-primary-50 px-2 py-0.5 rounded">Required</span>
          </div>
          <div className="grid grid-cols-1 gap-2">
            {MOCK_SITES.map(site => (
              <label 
                key={site.id}
                className={`relative flex items-center p-4 rounded-2xl border-2 transition-all cursor-pointer ${
                  site.id === 's1' ? 'border-primary-500 bg-primary-50/30' : 'border-gray-50 bg-gray-50'
                }`}
              >
                <input type="radio" name="site" value={site.id} defaultChecked={site.id === 's1'} className="sr-only" />
                <div className="flex items-center gap-3 w-full">
                  <div className={`w-4 h-4 rounded-full border-2 flex items-center justify-center ${
                    site.id === 's1' ? 'border-primary-500 bg-primary-500' : 'border-gray-300'
                  }`}>
                    {site.id === 's1' && <div className="w-1.5 h-1.5 bg-white rounded-full" />}
                  </div>
                  <div>
                    <p className="text-sm font-bold">{site.name}</p>
                    <p className="text-xs text-gray-400">{site.location}</p>
                  </div>
                </div>
              </label>
            ))}
          </div>
        </div>

        {/* Activity Selection */}
        <div className="bg-white p-5 rounded-3xl border border-gray-100 shadow-subtle space-y-4">
          <span className="text-xs font-bold text-gray-400 uppercase tracking-widest pl-1">Primary Activity</span>
          <div className="grid grid-cols-3 gap-3">
            {ACTIVITIES.map((act) => (
              <button
                key={act.type}
                type="button"
                onClick={() => setSelectedActivity(act.type)}
                className={`p-3 rounded-2xl border-2 flex flex-col items-center justify-center gap-2 transition-all ${
                  selectedActivity === act.type 
                    ? 'border-primary-500 bg-primary-50 text-primary-600 scale-95 shadow-inner' 
                    : 'border-transparent bg-gray-50 text-gray-500'
                }`}
              >
                <act.icon size={20} />
                <span className="text-[10px] font-bold uppercase tracking-tight">{act.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Hours Selection */}
        <div className="grid grid-cols-2 gap-4">
          <div className="bg-white p-5 rounded-3xl border border-gray-100 shadow-subtle space-y-3">
            <span className="text-xs font-bold text-gray-400 uppercase tracking-widest">Normal Hrs</span>
            <div className="flex items-center justify-between">
              <button 
                type="button"
                onClick={() => setHours(Math.max(0, hours - 1))}
                className="w-10 h-10 rounded-xl bg-gray-50 flex items-center justify-center text-gray-600 active:bg-gray-200"
              >
                <X size={18} className="rotate-45" />
              </button>
              <span className="text-2xl font-display font-bold">{hours}</span>
              <button 
                type="button"
                onClick={() => setHours(hours + 1)}
                className="w-10 h-10 rounded-xl bg-gray-50 flex items-center justify-center text-gray-600 active:bg-gray-200"
              >
                <Plus size={18} />
              </button>
            </div>
          </div>
          <div className="bg-white p-5 rounded-3xl border border-gray-100 shadow-subtle space-y-3">
            <span className="text-xs font-bold text-gray-400 uppercase tracking-widest">Overtime</span>
            <div className="flex items-center justify-between">
              <button 
                type="button"
                onClick={() => setOvertime(Math.max(0, overtime - 1))}
                className="w-10 h-10 rounded-xl bg-gray-50 flex items-center justify-center text-gray-600 active:bg-gray-200"
              >
                <X size={18} className="rotate-45" />
              </button>
              <span className="text-2xl font-display font-bold text-orange-500">{overtime}</span>
              <button 
                type="button"
                onClick={() => setOvertime(overtime + 1)}
                className="w-10 h-10 rounded-xl bg-gray-50 flex items-center justify-center text-gray-600 active:bg-gray-200"
              >
                <Plus size={18} />
              </button>
            </div>
          </div>
        </div>

        {/* Media & Details */}
        <div className="bg-white p-5 rounded-3xl border border-gray-100 shadow-subtle space-y-5">
           <div className="space-y-3">
             <span className="text-xs font-bold text-gray-400 uppercase tracking-widest pl-1">Photos / Proof</span>
             <div className="flex gap-3 overflow-x-auto pb-1 scrollbar-hide">
               <button type="button" className="w-20 h-20 shrink-0 border-2 border-dashed border-gray-100 rounded-2xl flex flex-col items-center justify-center text-primary-500 hover:bg-primary-50 transition-colors">
                 <Camera size={24} />
                 <span className="text-[10px] font-bold mt-1">SNAP</span>
               </button>
               {/* Pre-fill with a sample if needed or just empty */}
             </div>
           </div>

           <div className="space-y-2">
             <span className="text-xs font-bold text-gray-400 uppercase tracking-widest pl-1">Notes (Optional)</span>
             <textarea 
              rows={2}
              placeholder="Any specific issues or delays?"
              className="w-full bg-gray-50 border-none rounded-2xl px-4 py-3 text-sm focus:ring-2 focus:ring-primary-500/20 outline-none resize-none"
             />
           </div>
        </div>

        {/* Sticky Mobile Actions */}
        <div className="fixed bottom-0 inset-x-0 bg-white/80 backdrop-blur-xl border-t border-gray-100 p-4 pb-8 flex gap-3 lg:static lg:bg-transparent lg:border-none lg:p-0">
          <button 
            type="button"
            className="flex-1 py-4 px-6 bg-gray-100 text-gray-600 font-bold rounded-2xl flex items-center justify-center gap-2 active:scale-95 transition-all"
          >
            <Save size={18} />
            Draft
          </button>
          <button 
            type="submit"
            className="flex-[2] py-4 px-6 bg-primary-500 text-white font-bold rounded-2xl shadow-xl shadow-primary-500/30 flex items-center justify-center gap-2 active:scale-95 transition-all"
          >
            <CheckCircle2 size={18} />
            Submit Log
          </button>
        </div>
      </form>
    </div>
  );
}
