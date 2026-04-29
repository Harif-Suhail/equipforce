import React from 'react';
import { 
  ChevronLeft, 
  ChevronRight, 
  Calendar, 
  CheckCircle2, 
  Clock, 
  AlertCircle,
  Download,
  Send,
  Flag,
  Palmtree,
  Monitor as PresentIcon,
  TrendingUp,
  Check
} from 'lucide-react';
import { motion } from 'motion/react';
import { DayStatus, DayLog, WorkLog } from '../types';

const MOCK_MONTHLY_DATA: DayLog[] = Array.from({ length: 30 }, (_, i) => {
  const day = i + 1;
  const isWeekend = day % 7 === 0 || day % 7 === 6;
  const isHoliday = day === 15;
  
  if (isHoliday) {
    return { day, hours: 0, overtime: 0, status: DayStatus.HOLIDAY, isHoliday: true };
  }
  if (isWeekend) {
    return { day, hours: 0, overtime: 0, status: DayStatus.ABSENT };
  }
  if (day === 12) {
    return { day, hours: 0, overtime: 0, status: DayStatus.LEAVE };
  }
  
  return { 
    day, 
    hours: 8, 
    overtime: day % 5 === 0 ? 2 : 0, 
    status: DayStatus.PRESENT 
  };
});

interface MonthlyTimesheetProps {
  logs: WorkLog[];
}

export function MonthlyTimesheet({ logs }: MonthlyTimesheetProps) {
  const [status, setStatus] = React.useState<'draft' | 'submitted' | 'pm_approved' | 'approved'>('draft');
  const [isSubmitting, setIsSubmitting] = React.useState(false);

  const handleSubmit = () => {
    setIsSubmitting(true);
    setTimeout(() => {
      setStatus('submitted');
      setIsSubmitting(false);
    }, 1500);
  };

  const totalHours = MOCK_MONTHLY_DATA.reduce((acc, curr) => acc + curr.hours, 0);
  const totalOT = MOCK_MONTHLY_DATA.reduce((acc, curr) => acc + curr.overtime, 0);

  return (
    <div className="max-w-md mx-auto pb-32">
      <header className="mb-6 flex justify-between items-center px-4 py-6 bg-white rounded-3xl border border-gray-100 shadow-sm">
        <div className="space-y-1">
          <h1 className="font-display text-2xl font-bold text-gray-900">April 2024</h1>
          <div className="flex items-center gap-2">
            <span className={`text-[10px] font-bold uppercase tracking-widest px-2 py-0.5 rounded border ${
              status === 'approved' ? 'bg-green-50 text-green-600 border-green-100' :
              status === 'submitted' ? 'bg-orange-50 text-orange-600 border-orange-100' :
              'bg-gray-50 text-gray-400 border-gray-100'
            }`}>
              {status.replace('_', ' ')}
            </span>
          </div>
        </div>
        <div className="text-right flex flex-col items-end gap-1">
          <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Progress</p>
          <div className="flex gap-1">
            <div className={`w-4 h-1 rounded-full ${status === 'submitted' || status === 'approved' ? 'bg-green-500' : 'bg-gray-200'}`} />
            <div className={`w-4 h-1 rounded-full ${status === 'approved' ? 'bg-green-500' : 'bg-gray-200'}`} />
          </div>
        </div>
      </header>

      {/* Workflow Status Logic for Workers */}
      {(status === 'submitted' || status === 'approved') && (
        <div className="bg-white p-5 rounded-3xl border border-gray-100 shadow-subtle mb-6 space-y-4">
          <h4 className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Approval Track</h4>
          <div className="flex items-center justify-between">
            <div className="flex flex-col items-center gap-1.5 flex-1">
              <div className="w-8 h-8 rounded-full bg-green-500 text-white flex items-center justify-center shadow-lg shadow-green-500/20">
                <Check size={14} />
              </div>
              <span className="text-[9px] font-bold text-gray-800">PM Review</span>
            </div>
            <div className={`h-0.5 flex-1 ${status === 'approved' ? 'bg-green-200' : 'bg-gray-100'}`} />
            <div className="flex flex-col items-center gap-1.5 flex-1">
              <div className={`w-8 h-8 rounded-full border-2 flex items-center justify-center ${
                status === 'approved' ? 'border-green-500 text-green-500 bg-green-50' : 'border-gray-200 text-gray-300 bg-white'
              }`}>
                {status === 'approved' ? <Check size={14} /> : <Clock size={14} />}
              </div>
              <span className="text-[9px] font-bold text-gray-400">Dept Head</span>
            </div>
          </div>
        </div>
      )}

      {status === 'rejected' && (
        <div className="bg-red-50 border border-red-100 p-4 rounded-2xl mb-6 flex gap-3">
          <AlertCircle className="text-red-500 shrink-0" size={18} />
          <div className="space-y-1">
            <p className="text-xs font-bold text-red-800">Rejected by Admin</p>
            <p className="text-xs text-red-600">"Missing overtime proof for April 10th. Please attach photo."</p>
          </div>
        </div>
      )}

      {/* Summary Cards */}
      <div className="grid grid-cols-2 gap-4 mb-6">
        <div className="bg-white p-4 rounded-3xl border border-gray-100 shadow-subtle flex items-center gap-3">
          <div className="w-10 h-10 bg-primary-50 text-primary-600 rounded-xl flex items-center justify-center">
            <Clock size={20} />
          </div>
          <div>
            <p className="text-[10px] uppercase font-bold text-gray-400 tracking-wider">Norm. Hrs</p>
            <p className="text-lg font-bold">{totalHours}h</p>
          </div>
        </div>
        <div className="bg-white p-4 rounded-3xl border border-gray-100 shadow-subtle flex items-center gap-3">
          <div className="w-10 h-10 bg-orange-50 text-orange-600 rounded-xl flex items-center justify-center">
            <TrendingUp size={20} />
          </div>
          <div>
            <p className="text-[10px] uppercase font-bold text-gray-400 tracking-wider">Overtime</p>
            <p className="text-lg font-bold text-orange-500">{totalOT}h</p>
          </div>
        </div>
      </div>

      {/* Scannable List */}
      <div className="bg-white rounded-3xl border border-gray-100 shadow-card overflow-hidden">
        <div className="max-h-[50vh] overflow-y-auto scrollbar-hide divide-y divide-gray-50">
          {MOCK_MONTHLY_DATA.map((dayLog) => (
            <div key={dayLog.day} className={`p-4 flex items-center justify-between hover:bg-gray-50 transition-colors ${
              dayLog.status === DayStatus.HOLIDAY ? 'bg-blue-50/30' : 
              dayLog.status === DayStatus.LEAVE ? 'bg-orange-50/30' : ''
            }`}>
              <div className="flex items-center gap-4">
                <div className={`w-8 h-8 rounded-lg flex items-center justify-center text-xs font-bold ${
                  dayLog.status === DayStatus.PRESENT ? 'bg-primary-50 text-primary-600' :
                  dayLog.status === DayStatus.HOLIDAY ? 'bg-blue-100 text-blue-600' :
                  dayLog.status === DayStatus.LEAVE ? 'bg-orange-100 text-orange-600' :
                  'bg-gray-100 text-gray-400'
                }`}>
                  {dayLog.day}
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-bold text-gray-900">
                      {dayLog.status === DayStatus.PRESENT ? 'Worked' : dayLog.status}
                    </span>
                    {dayLog.isHoliday && <Flag size={12} className="text-blue-500 fill-blue-500" />}
                    {dayLog.status === DayStatus.LEAVE && <Palmtree size={12} className="text-orange-500" />}
                  </div>
                  <p className="text-[10px] text-gray-400 font-medium uppercase tracking-tight">
                    {dayLog.status === DayStatus.PRESENT ? `${dayLog.hours}h normal • ${dayLog.overtime}h OT` : 'No hours logged'}
                  </p>
                </div>
              </div>
              
              {dayLog.status === DayStatus.PRESENT && (
                <div className="text-right">
                  <span className="text-sm font-mono font-bold text-gray-600">{dayLog.hours + dayLog.overtime}h</span>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Floating Action Bar */}
      <div className="fixed bottom-0 inset-x-0 bg-white/80 backdrop-blur-xl border-t border-gray-100 p-4 pb-8 flex gap-3 lg:static lg:bg-transparent lg:border-none lg:p-0 mt-6 md:mt-8">
        <button 
          className="flex-1 py-4 px-6 bg-gray-100 text-gray-600 font-bold rounded-2xl flex items-center justify-center gap-2 active:scale-95 transition-all text-sm outline-none"
          onClick={() => window.print()}
        >
          <Download size={18} />
          PDF
        </button>
        <button 
          className="flex-[2] py-4 px-6 bg-primary-500 text-white font-bold rounded-2xl shadow-xl shadow-primary-500/30 flex items-center justify-center gap-2 active:scale-95 transition-all text-sm outline-none disabled:opacity-50 disabled:shadow-none"
          onClick={handleSubmit}
          disabled={status === 'submitted' || status === 'approved' || isSubmitting}
        >
          {isSubmitting ? (
             <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
          ) : (
            <>
              <Send size={18} />
              {status === 'draft' || status === 'rejected' ? 'Submit for Review' : 'Verified'}
            </>
          )}
        </button>
      </div>
    </div>
  );
}
