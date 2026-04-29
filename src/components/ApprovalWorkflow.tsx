import React from 'react';
import { 
  CheckCircle2, 
  Clock, 
  AlertCircle,
  FileSpreadsheet,
  ChevronLeft,
  ChevronRight,
  TrendingUp,
  FileText,
  Briefcase,
  Check,
  X,
  Camera,
  HardHat
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { MOCK_WORKERS } from '../constants';
import { WorkLog } from '../types';

interface ApprovalWorkflowProps {
  logs: WorkLog[];
  onUpdateStatus: (id: string, status: 'approved' | 'rejected') => void;
}

export function ApprovalWorkflow({ logs, onUpdateStatus }: ApprovalWorkflowProps) {
  const [selectedWorkerId, setSelectedWorkerId] = React.useState<string | null>(null);
  const [rejectComment, setRejectComment] = React.useState('');
  const [isRejecting, setIsRejecting] = React.useState(false);
  const [isProcessingAction, setIsProcessingAction] = React.useState(false);

  const handleAction = async (status: 'approved' | 'rejected') => {
    if (selectedLog) {
      setIsProcessingAction(true);
      // Simulate network delay
      await new Promise(resolve => setTimeout(resolve, 800));
      onUpdateStatus(selectedLog.id, status);
      setSelectedLog(null);
      setIsRejecting(false);
      setRejectComment('');
      setIsProcessingAction(false);
    }
  };

  return (
    <div className="space-y-8 relative font-sans">
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl font-bold text-gray-900">Submission Approvals</h1>
          <p className="text-gray-500 text-sm">Review workforce monthly activity and verify billing hours.</p>
        </div>
        <div className="flex items-center gap-3">
          <button className="flex items-center gap-2 px-4 py-2.5 bg-white border border-gray-200 rounded-xl text-sm font-medium hover:bg-gray-50 transition-all shadow-subtle hover:border-primary-200">
            <FileSpreadsheet size={16} className="text-green-600" />
            <span className="hidden sm:inline font-bold">Export Excel</span>
          </button>
        </div>
      </header>

      {/* Stats Summary for Approvals */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-5 rounded-3xl border border-gray-100 shadow-subtle flex items-center gap-4 group hover:border-primary-100 transition-colors">
          <div className="w-12 h-12 bg-orange-50 text-orange-600 rounded-2xl flex items-center justify-center">
            <Clock size={24} />
          </div>
          <div>
            <p className="text-[10px] uppercase font-bold text-gray-400 tracking-widest leading-none mb-1">Awaiting Review</p>
            <p className="text-2xl font-bold font-display">{logs.filter(l => l.status === 'submitted').length}</p>
          </div>
        </div>
        <div className="bg-white p-5 rounded-3xl border border-gray-100 shadow-subtle flex items-center gap-4 group hover:border-primary-100 transition-colors">
          <div className="w-12 h-12 bg-green-50 text-green-600 rounded-2xl flex items-center justify-center">
            <CheckCircle2 size={24} />
          </div>
          <div>
            <p className="text-[10px] uppercase font-bold text-gray-400 tracking-widest leading-none mb-1">Verified Today</p>
            <p className="text-2xl font-bold font-display">{logs.filter(l => l.status === 'approved').length}</p>
          </div>
        </div>
        <div className="bg-white p-5 rounded-3xl border border-gray-100 shadow-subtle flex items-center gap-4 group hover:border-primary-100 transition-colors">
          <div className="w-12 h-12 bg-primary-50 text-primary-600 rounded-2xl flex items-center justify-center">
            <TrendingUp size={24} />
          </div>
          <div>
            <p className="text-[10px] uppercase font-bold text-gray-400 tracking-widest leading-none mb-1">Budget Impact</p>
            <p className="text-2xl font-bold font-display">${(logs.reduce((acc,l) => acc + (l.hours * 45), 0) / 1000).toFixed(1)}k</p>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-3xl border border-gray-100 shadow-card overflow-hidden">
        <div className="p-6 border-b border-gray-50 flex items-center justify-between">
          <h3 className="font-display font-bold">Monthly Status - April 2024</h3>
          <div className="flex items-center gap-2">
            <button className="p-2 hover:bg-gray-50 rounded-lg transition-colors"><ChevronLeft size={18}/></button>
            <button className="p-2 hover:bg-gray-50 rounded-lg transition-colors"><ChevronRight size={18}/></button>
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-gray-50/50">
              <tr>
                <th className="px-6 py-4 text-[10px] font-bold text-gray-400 uppercase tracking-widest">Worker</th>
                <th className="px-6 py-4 text-[10px] font-bold text-gray-400 uppercase tracking-widest">Normal Hrs</th>
                <th className="px-6 py-4 text-[10px] font-bold text-gray-400 uppercase tracking-widest">Total OT</th>
                <th className="px-6 py-4 text-[10px] font-bold text-gray-400 uppercase tracking-widest">PM Review</th>
                <th className="px-6 py-4 text-[10px] font-bold text-gray-400 uppercase tracking-widest">Dept Head</th>
                <th className="px-6 py-4"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50 text-sm">
              {MOCK_WORKERS.slice(0, 4).map(worker => {
                const pmApproved = Math.random() > 0.3;
                const dhApproved = pmApproved && Math.random() > 0.5;
                
                return (
                  <tr key={worker.id} className="hover:bg-gray-50/30 transition-colors">
                    <td className="px-6 py-5">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-primary-100 flex items-center justify-center text-[10px] font-bold text-primary-600">
                          {worker.name[0]}
                        </div>
                        <span className="font-bold">{worker.name}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 font-medium text-gray-600">168h</td>
                    <td className="px-6 py-4 font-bold text-orange-500">12h</td>
                    <td className="px-6 py-4">
                      <button className={`text-[10px] font-bold flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg transition-all ${
                        pmApproved ? 'text-green-600 bg-green-50' : 'text-primary-600 bg-primary-50 hover:bg-primary-100'
                      }`}>
                        {pmApproved ? <Check size={12} /> : <Clock size={12} />}
                        {pmApproved ? 'PM SIGNED' : 'SIGN AS PM'}
                      </button>
                    </td>
                    <td className="px-6 py-4">
                      <button 
                        disabled={!pmApproved}
                        className={`text-[10px] font-bold flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg transition-all ${
                          dhApproved ? 'text-green-600 bg-green-50' : 
                          pmApproved ? 'text-blue-600 bg-blue-50 hover:bg-blue-100' : 'text-gray-300 bg-gray-50 cursor-not-allowed'
                        }`}
                      >
                        {dhApproved ? <Check size={12} /> : <Clock size={12} />}
                        {dhApproved ? 'DEPT HEAD SIGNED' : 'SIGN AS DEPT HEAD'}
                      </button>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <button 
                        onClick={() => setSelectedWorkerId(worker.id)}
                        className="text-primary-600 font-bold text-[10px] uppercase tracking-widest hover:underline"
                      >
                        Full Review
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Full Sheet Review Side-over */}
      <AnimatePresence>
        {selectedWorkerId && (() => {
          const worker = MOCK_WORKERS.find(w => w.id === selectedWorkerId);
          const workerLogs = logs.filter(l => l.workerId === selectedWorkerId);
          const pmApproved = Math.random() > 0.3; // Prototype simulation
          
          return (
            <>
              <motion.div 
                initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                onClick={() => setSelectedWorkerId(null)}
                className="fixed inset-0 bg-black/40 backdrop-blur-sm z-[200]" 
              />
              <motion.div 
                initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }}
                transition={{ type: 'spring', damping: 25, stiffness: 200 }}
                className="fixed inset-y-0 right-0 w-full max-w-2xl bg-white shadow-2xl z-[201] flex flex-col font-sans"
              >
                <div className="p-8 border-b border-gray-100 flex items-center justify-between bg-gray-50/50">
                  <div className="flex items-center gap-4">
                    <div className="h-14 w-14 bg-white border border-gray-100 rounded-2xl shadow-sm flex items-center justify-center font-display font-bold text-primary-600 text-xl">
                      {worker?.name?.[0]}
                    </div>
                    <div>
                      <h2 className="font-display font-bold text-xl text-gray-900">{worker?.name}</h2>
                      <p className="text-sm text-gray-500 font-medium">Monthly Timesheet Review • April 2024</p>
                    </div>
                  </div>
                  <button 
                    onClick={() => setSelectedWorkerId(null)}
                    className="p-3 hover:bg-gray-200 rounded-2xl transition-colors bg-white border border-gray-100"
                  >
                    <X size={20} />
                  </button>
                </div>

                <div className="flex-1 overflow-y-auto p-8 space-y-10">
                  {/* Summary Cards */}
                  <div className="grid grid-cols-3 gap-4">
                    <div className="bg-gray-50 p-4 rounded-2xl border border-gray-100 text-center">
                      <p className="text-[10px] font-bold text-gray-400 uppercase mb-1">Standard</p>
                      <p className="text-xl font-bold">160h</p>
                    </div>
                    <div className="bg-orange-50 p-4 rounded-2xl border border-orange-100 text-center">
                      <p className="text-[10px] font-bold text-orange-400 uppercase mb-1">Overtime</p>
                      <p className="text-xl font-bold text-orange-600">12h</p>
                    </div>
                    <div className="bg-primary-50 p-4 rounded-2xl border border-primary-100 text-center">
                      <p className="text-[10px] font-bold text-primary-400 uppercase mb-1">Days</p>
                      <p className="text-xl font-bold text-primary-600">22</p>
                    </div>
                  </div>

                  {/* Daily Log List */}
                  <div className="space-y-4">
                    <h4 className="text-[10px] font-bold text-gray-400 uppercase tracking-widest px-1">Daily Log Breakdown</h4>
                    <div className="space-y-3">
                      {workerLogs.map(log => (
                        <div key={log.id} className="p-4 bg-white border border-gray-100 rounded-2xl shadow-sm hover:border-primary-200 transition-colors">
                          <div className="flex justify-between items-start mb-2">
                             <p className="text-xs font-bold text-gray-900">{new Date(log.date).toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })}</p>
                             <div className="flex gap-2">
                               <span className="text-[10px] font-bold px-2 py-0.5 bg-gray-50 rounded text-gray-500">{log.hours}h Reg</span>
                               {log.overtime > 0 && <span className="text-[10px] font-bold px-2 py-0.5 bg-orange-50 rounded text-orange-600">{log.overtime}h OT</span>}
                             </div>
                          </div>
                          <p className="text-xs text-gray-500 leading-relaxed mb-3">"{log.activityDescription || log.notes}"</p>
                          {log.equipmentName && (
                            <div className="flex items-center gap-2 text-[10px] font-bold text-primary-600 bg-primary-50 w-fit px-2 py-1 rounded-lg">
                              <HardHat size={12} />
                              {log.equipmentName}
                            </div>
                          )}
                        </div>
                      ))}
                      {workerLogs.length === 0 && (
                        <div className="py-8 text-center bg-gray-50 rounded-2xl border border-dashed border-gray-200">
                           <p className="text-xs text-gray-400">No individual logs recorded for this period.</p>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Status & Rejection logic */}
                  {isRejecting ? (
                    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-3">
                      <label className="text-[10px] font-bold text-red-500 uppercase tracking-widest pl-1">Rejection Reason (Compulsory)</label>
                      <textarea 
                        value={rejectComment}
                        onChange={(e) => setRejectComment(e.target.value)}
                        placeholder="e.g. Missing logs for Monday 15th. Please clarify OT justification."
                        className="w-full bg-red-50/50 border-2 border-red-100 rounded-3xl p-4 text-sm focus:outline-none focus:ring-4 focus:ring-red-500/10 placeholder:text-red-300 resize-none h-32"
                      />
                    </motion.div>
                  ) : null}
                </div>

                <div className="p-8 border-t border-gray-100 bg-white sticky bottom-0">
                   {isRejecting ? (
                      <div className="flex gap-4">
                        <button 
                          onClick={() => setIsRejecting(false)}
                          className="flex-1 py-4 bg-gray-100 text-gray-600 font-bold rounded-2xl active:scale-[0.98] transition-all"
                        >
                          Cancel
                        </button>
                        <button 
                          onClick={() => {
                            setSelectedWorkerId(null);
                            setIsRejecting(false);
                            setRejectComment('');
                          }}
                          disabled={!rejectComment}
                          className="flex-[2] py-4 bg-red-500 text-white font-bold rounded-2xl shadow-xl shadow-red-500/30 flex items-center justify-center gap-2 active:scale-95 transition-all disabled:opacity-50"
                        >
                          <AlertCircle size={18} />
                          Return for Correction
                        </button>
                      </div>
                   ) : (
                      <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-4">
                           <button 
                             onClick={() => setIsRejecting(true)}
                             className="w-full py-4 bg-gray-100 text-red-500 font-bold rounded-2xl active:scale-[0.98] transition-all text-sm"
                           >
                             Reject Sheet
                           </button>
                        </div>
                        <div className="space-y-4">
                           <button 
                             onClick={() => setSelectedWorkerId(null)}
                             className="w-full py-4 bg-primary-500 text-white font-bold rounded-2xl shadow-xl shadow-primary-500/30 flex items-center justify-center gap-2 active:scale-95 transition-all text-sm"
                           >
                             <Check size={18} />
                             {pmApproved ? 'Final Dept Head Approval' : 'Approve as PM'}
                           </button>
                        </div>
                      </div>
                   )}
                </div>
              </motion.div>
            </>
          );
        })()}
      </AnimatePresence>
    </div>
  );
}
