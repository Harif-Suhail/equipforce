import React from 'react';
import { 
  Clock, 
  MapPin, 
  Camera, 
  CheckCircle2, 
  LogOut,
  Calendar,
  Zap,
  HardHat,
  ChevronRight
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { MOCK_SITES, MOCK_USER, MOCK_EQUIPMENT } from '../constants';
import { ActivityType, WorkLog, Equipment } from '../types';

interface FieldLoggerProps {
  onLogout: () => void;
  onAddLog: (log: WorkLog) => void;
}

export function FieldLogger({ onLogout, onAddLog }: FieldLoggerProps) {
  const [step, setStep] = React.useState(1);
  const [isSubmitting, setIsSubmitting] = React.useState(false);
  const [success, setSuccess] = React.useState(false);
  const [selectedSite, setSelectedSite] = React.useState(MOCK_SITES[0]);
  const [selectedEquipment, setSelectedEquipment] = React.useState<Equipment | null>(null);
  const [hours, setHours] = React.useState('8');
  const [ot, setOt] = React.useState('0');
  const [notes, setNotes] = React.useState('');
  const [error, setError] = React.useState<string | null>(null);

  const handleSubmit = () => {
    if (!notes.trim()) {
      setError('Please provide a brief description of work performed.');
      return;
    }
    
    setError(null);
    setIsSubmitting(true);
    
    // Create new log entry
    const newLog: WorkLog = {
      id: Math.random().toString(36).substr(2, 9),
      workerId: MOCK_USER.id,
      workerName: MOCK_USER.name,
      siteId: selectedSite.id,
      siteName: selectedSite.name,
      date: new Date().toISOString().split('T')[0],
      hours: parseInt(hours) || 0,
      overtime: parseInt(ot) || 0,
      status: 'submitted',
      activityType: ActivityType.GENERAL,
      activityDescription: notes,
      notes: notes,
      equipmentId: selectedEquipment?.id,
      equipmentName: selectedEquipment?.name
    };

    setTimeout(() => {
      onAddLog(newLog);
      setIsSubmitting(false);
      setSuccess(true);
    }, 2000);
  };

  if (success) {
    return (
      <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center p-8 text-center space-y-6">
        <motion.div 
          initial={{ scale: 0.5, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="w-24 h-24 bg-green-500 text-white rounded-full flex items-center justify-center shadow-xl shadow-green-500/20"
        >
          <CheckCircle2 size={48} />
        </motion.div>
        <div className="space-y-2">
          <h2 className="text-2xl font-bold text-gray-900">Log Submitted!</h2>
          <p className="text-gray-500">Your daily entry has been recorded and sent for approval.</p>
        </div>
        <button 
          onClick={() => { setSuccess(false); setStep(1); }}
          className="w-full max-w-xs py-4 bg-primary-500 text-white font-bold rounded-2xl"
        >
          Submit Another Log
        </button>
        <button 
          onClick={onLogout}
          className="text-gray-400 font-bold text-sm flex items-center gap-2"
        >
          <LogOut size={16} /> Logout
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white md:bg-gray-50 flex flex-col items-center">
      {/* Mobile-style sticky header */}
      <header className="w-full max-w-lg bg-white border-b border-gray-100 p-6 flex items-center justify-between sticky top-0 z-50">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-primary-500 text-white rounded-xl flex items-center justify-center shadow-lg shadow-primary-500/20">
            <HardHat size={20} />
          </div>
          <div>
            <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest leading-none">Field App</p>
            <h1 className="font-bold text-gray-900">Welcome, Robert</h1>
          </div>
        </div>
        <button onClick={onLogout} className="p-2 text-gray-400 hover:text-red-500 transition-colors">
          <LogOut size={20} />
        </button>
      </header>

      <main className="w-full max-w-lg flex-1 p-6 space-y-8">
        {/* Progress Stepper */}
        <div className="flex items-center justify-between px-4 pb-4">
          {[1, 2, 3, 4].map((s) => (
            <React.Fragment key={s}>
              <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-xs transition-all ${
                s <= step ? 'bg-primary-500 text-white shadow-lg shadow-primary-500/20' : 'bg-gray-100 text-gray-400'
              }`}>
                {s}
              </div>
              {s < 4 && <div className={`flex-1 h-0.5 mx-2 ${s < step ? 'bg-primary-500' : 'bg-gray-100'}`} />}
            </React.Fragment>
          ))}
        </div>

        {/* Step Content */}
        <div className="space-y-6">
          {step === 1 && (
            <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="space-y-6">
              <div className="space-y-2">
                <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest pl-1">Where are you working?</label>
                <div className="grid grid-cols-1 gap-3">
                  {MOCK_SITES.map(site => (
                    <button 
                      key={site.id}
                      onClick={() => {
                        setSelectedSite(site);
                        setStep(2);
                      }}
                      className={`w-full p-5 rounded-3xl border-2 transition-all group flex items-center justify-between ${
                        selectedSite?.id === site.id ? 'border-primary-500 bg-white shadow-lg' : 'bg-gray-50 border-transparent hover:border-primary-200'
                      }`}
                    >
                      <div className="flex items-center gap-4">
                        <div className={`w-12 h-12 rounded-2xl flex items-center justify-center shadow-sm ${
                          selectedSite?.id === site.id ? 'bg-primary-50 text-primary-600' : 'bg-white text-primary-500'
                        }`}>
                          <MapPin size={22} />
                        </div>
                        <div>
                          <p className="font-bold text-gray-900">{site.name}</p>
                          <p className="text-xs text-gray-400">{site.location}</p>
                        </div>
                      </div>
                      <ChevronRight size={20} className={selectedSite?.id === site.id ? 'text-primary-500' : 'text-gray-300'} />
                    </button>
                  ))}
                </div>
              </div>
            </motion.div>
          )}

          {step === 2 && (
            <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="space-y-6">
              <div className="space-y-2">
                <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest pl-1">Equipment Used (Optional)</label>
                <div className="grid grid-cols-1 gap-3">
                  <button 
                    onClick={() => {
                      setSelectedEquipment(null);
                      setStep(3);
                    }}
                    className={`w-full p-5 rounded-3xl border-2 transition-all group flex items-center justify-between ${
                      selectedEquipment === null ? 'border-primary-500 bg-white shadow-lg' : 'bg-gray-50 border-transparent hover:border-primary-200'
                    }`}
                  >
                    <div className="flex items-center gap-4">
                      <div className={`w-12 h-12 rounded-2xl flex items-center justify-center shadow-sm ${
                        selectedEquipment === null ? 'bg-primary-50 text-primary-600' : 'bg-white text-primary-500'
                      }`}>
                        <Zap size={22} />
                      </div>
                      <p className="font-bold text-gray-900">None / Personal Tools Only</p>
                    </div>
                    <ChevronRight size={20} className={selectedEquipment === null ? 'text-primary-500' : 'text-gray-300'} />
                  </button>

                  {MOCK_EQUIPMENT.slice(0, 3).map(equip => (
                    <button 
                      key={equip.id}
                      onClick={() => {
                        setSelectedEquipment(equip);
                        setStep(3);
                      }}
                      className={`w-full p-5 rounded-3xl border-2 transition-all group flex items-center justify-between ${
                        selectedEquipment?.id === equip.id ? 'border-primary-500 bg-white shadow-lg' : 'bg-gray-50 border-transparent hover:border-primary-200'
                      }`}
                    >
                      <div className="flex items-center gap-4">
                        <div className={`w-12 h-12 rounded-2xl flex items-center justify-center shadow-sm ${
                          selectedEquipment?.id === equip.id ? 'bg-primary-50 text-primary-600' : 'bg-white text-primary-500'
                        }`}>
                          <HardHat size={22} />
                        </div>
                        <div>
                          <p className="font-bold text-gray-900">{equip.name}</p>
                          <p className="text-xs text-gray-400">{equip.category} • {equip.serialNumber}</p>
                        </div>
                      </div>
                      <ChevronRight size={20} className={selectedEquipment?.id === equip.id ? 'text-primary-500' : 'text-gray-300'} />
                    </button>
                  ))}
                </div>
              </div>
              <button 
                onClick={() => setStep(1)}
                className="w-full py-5 bg-gray-100 text-gray-500 font-bold rounded-3xl active:scale-95 transition-all text-sm"
              >
                Back to Site
              </button>
            </motion.div>
          )}

          {step === 3 && (
            <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="space-y-6">
              <div className="space-y-2">
                <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest pl-1">Activity Logging</label>
                <div className="bg-gray-50 p-6 rounded-[32px] space-y-6">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest flex items-center gap-1">
                        <Clock size={12} /> Hours
                      </p>
                      <input 
                        type="number" 
                        value={hours}
                        onChange={(e) => setHours(e.target.value)}
                        className="w-full bg-white border-none rounded-2xl p-4 font-bold text-lg focus:ring-2 focus:ring-primary-500/20 outline-none" 
                      />
                    </div>
                    <div className="space-y-2">
                      <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest flex items-center gap-1 text-orange-500">
                        <Zap size={12} /> OT
                      </p>
                      <input 
                        type="number" 
                        value={ot}
                        onChange={(e) => setOt(e.target.value)}
                        className="w-full bg-white border-none rounded-2xl p-4 font-bold text-lg focus:ring-2 focus:ring-primary-500/20 outline-none" 
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Trade Category</p>
                    <select className="w-full bg-white border-none rounded-2xl p-4 font-medium text-sm focus:ring-2 focus:ring-primary-500/20">
                      {Object.values(ActivityType).map(type => (
                        <option key={type} value={type}>{type}</option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <button 
                  onClick={() => setStep(2)}
                  className="py-5 bg-gray-100 text-gray-500 font-bold rounded-3xl"
                >
                  Back
                </button>
                <button 
                  onClick={() => setStep(4)}
                  className="py-5 bg-primary-500 text-white font-bold rounded-3xl shadow-xl shadow-primary-500/20 active:scale-95 transition-all text-sm"
                >
                  Next step
                </button>
              </div>
            </motion.div>
          )}

          {step === 4 && (
            <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="space-y-8">
              <div className="space-y-2">
                <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest pl-1">Final Verification</label>
                <div className="space-y-4">
                  <div className="h-48 bg-gray-50 border-2 border-dashed border-gray-200 rounded-[40px] flex flex-col items-center justify-center text-gray-400 hover:border-primary-500 hover:text-primary-500 cursor-pointer transition-all gap-2">
                    <Camera size={32} />
                    <span className="text-xs font-bold uppercase tracking-widest">Site Photo</span>
                  </div>
                  <div className="space-y-2">
                    <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Notes</p>
                    <textarea 
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="Any comments about today's work..." 
                      className={`w-full bg-gray-50 border-2 rounded-2xl p-4 text-sm h-32 focus:ring-2 focus:ring-primary-500/20 resize-none transition-all outline-none ${error ? 'border-red-300 bg-red-50/10' : 'border-transparent'}`} 
                    />
                    <AnimatePresence>
                      {error && (
                        <motion.p 
                          initial={{ opacity: 0, height: 0 }} 
                          animate={{ opacity: 1, height: 'auto' }} 
                          exit={{ opacity: 0, height: 0 }}
                          className="text-[10px] font-bold text-red-500 px-1"
                        >
                          {error}
                        </motion.p>
                      )}
                    </AnimatePresence>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                 <button onClick={() => setStep(3)} className="py-5 bg-gray-100 text-gray-400 font-bold rounded-3xl">Back</button>
                 <button 
                   onClick={handleSubmit} 
                   disabled={isSubmitting}
                   className="py-5 bg-primary-500 text-white font-bold rounded-3xl shadow-xl shadow-primary-500/20 active:scale-95 transition-all flex items-center justify-center gap-2"
                 >
                   {isSubmitting ? <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" /> : 'Log Entry'}
                 </button>
              </div>
            </motion.div>
          )}
        </div>
      </main>

      <div className="p-8 border-t border-gray-100 w-full max-w-lg mt-auto bg-white/80 backdrop-blur-md">
         <div className="flex items-center gap-4 bg-gray-50 p-4 rounded-2xl">
            <Calendar size={20} className="text-primary-500" />
            <div>
               <p className="text-xs font-bold text-gray-900">{new Date().toDateString()}</p>
               <div className="flex items-center gap-1">
                 <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                 <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Ready to log</span>
               </div>
            </div>
         </div>
      </div>
    </div>
  );
}
