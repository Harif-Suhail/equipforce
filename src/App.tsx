/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Sidebar } from './components/Sidebar';
import { Dashboard } from './components/Dashboard';
import { DailyLog } from './components/DailyLog';
import { EquipmentList } from './components/EquipmentList';
import { ManpowerList } from './components/ManpowerList';
import { ApprovalWorkflow } from './components/ApprovalWorkflow';
import { MonthlyTimesheet } from './components/MonthlyTimesheet';
import { SitesList } from './components/SitesList';
import { Reports } from './components/Reports';
import { Login } from './components/Login';
import { FieldLogger } from './components/FieldLogger';
import { MOCK_USER, MOCK_LOGS as INITIAL_LOGS } from './constants';
import { UserRole, WorkLog } from './types';
import { Bell, Search, ChevronDown, Plus, CheckCircle2, XCircle, Info, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';

export default function App() {
  const [activeTab, setActiveTab] = React.useState('dashboard');
  const [isAuthenticated, setIsAuthenticated] = React.useState(false);
  const [role, setRole] = React.useState<UserRole>(UserRole.ADMIN);
  const [logs, setLogs] = React.useState<WorkLog[]>(INITIAL_LOGS);
  const [toasts, setToasts] = React.useState<{id: string, type: 'success' | 'error' | 'info', message: string}[]>([]);

  const addToast = (message: string, type: 'success' | 'error' | 'info' = 'success') => {
    const id = Math.random().toString(36).substr(2, 9);
    setToasts(prev => [...prev, { id, type, message }]);
    setTimeout(() => {
      setToasts(prev => prev.filter(t => t.id !== id));
    }, 4000);
  };

  const handleLogin = (selectedRole: UserRole) => {
    setRole(selectedRole);
    setIsAuthenticated(true);
    addToast(`Logged in as ${selectedRole.replace('_', ' ')}`, 'info');
    if (selectedRole === UserRole.FIELD_WORKER) {
      setActiveTab('daily-log');
    } else {
      setActiveTab('dashboard');
    }
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setActiveTab('dashboard');
    addToast('Logged out successfully', 'info');
  };

  const handleUpdateLogStatus = (logId: string, status: 'approved' | 'rejected') => {
    // Simulate API delay
    setLogs(prev => prev.map(log => 
      log.id === logId ? { ...log, status: 'submitted' } : log // Temporary loading state if we had one, but we'll just delay the final update
    ));
    
    setTimeout(() => {
      setLogs(prev => prev.map(log => 
        log.id === logId ? { ...log, status } : log
      ));
      addToast(`Timesheet ${status === 'approved' ? 'approved' : 'returned to worker'}`, status === 'approved' ? 'success' : 'info');
    }, 800);
  };

  const handleClearLogs = () => {
    setLogs([]);
    addToast('All logs cleared (Demo: Empty State Test)', 'info');
  };

  const handleAddLog = (newLog: WorkLog) => {
    setLogs(prev => [newLog, ...prev]);
    addToast('Daily work log submitted for approval', 'success');
  };

  if (!isAuthenticated) {
    return <Login onLogin={handleLogin} />;
  }

  if (role === UserRole.FIELD_WORKER) {
    return <FieldLogger onLogout={handleLogout} onAddLog={handleAddLog} />;
  }

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard': return <Dashboard logs={logs} />;
      case 'sites': return <SitesList />;
      case 'daily-log': return <DailyLog />;
      case 'monthly-sheet': return <MonthlyTimesheet logs={logs} />;
      case 'equipment': return <EquipmentList />;
      case 'manpower': return <ManpowerList />;
      case 'timesheets': return <ApprovalWorkflow logs={logs} onUpdateStatus={handleUpdateLogStatus} />;
      case 'reports': return <Reports />;
      default: return <Dashboard logs={logs} />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex font-sans">
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} role={role} onLogout={handleLogout} />
      
      <main className="flex-1 lg:ml-64 min-h-screen relative">
        {/* Toast Container */}
        <div className="fixed top-6 right-6 z-[200] flex flex-col gap-3 pointer-events-none">
          <AnimatePresence>
            {toasts.map(toast => (
              <motion.div
                key={toast.id}
                initial={{ opacity: 0, x: 20, scale: 0.9 }}
                animate={{ opacity: 1, x: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9, x: 20 }}
                className="pointer-events-auto min-w-[300px] bg-white rounded-2xl shadow-xl border border-gray-100 p-4 flex items-center gap-3"
              >
                {toast.type === 'success' && <CheckCircle2 className="text-green-500" size={20} />}
                {toast.type === 'error' && <XCircle className="text-red-500" size={20} />}
                {toast.type === 'info' && <Info className="text-blue-500" size={20} />}
                <p className="text-sm font-bold text-gray-700 flex-1">{toast.message}</p>
                <button onClick={() => setToasts(prev => prev.filter(t => t.id !== toast.id))} className="text-gray-300 hover:text-gray-500">
                  <X size={16} />
                </button>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Top Header */}
        <header className="sticky top-0 z-30 bg-white/80 backdrop-blur-md border-b border-gray-100 h-16 px-4 lg:px-8 flex items-center justify-between">
          <div className="flex-1 max-w-xl hidden md:flex">
            <div className="relative w-full group">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-primary-500 transition-colors" size={18} />
              <input 
                type="text" 
                placeholder="Search resources, sites, or logs..."
                className="w-full bg-gray-50/50 border border-transparent rounded-xl py-2 pl-10 pr-4 focus:bg-white focus:border-primary-200 focus:outline-none transition-all text-sm"
              />
            </div>
          </div>

          <div className="flex items-center gap-2 lg:gap-4 ml-auto">
            <button className="relative p-2 text-gray-400 hover:text-gray-600 transition-colors">
              <Bell size={20} />
              <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-white" />
            </button>
            <button 
              onClick={handleClearLogs}
              className="p-2 text-gray-400 hover:text-red-500 transition-colors hidden sm:block"
              title="Clear all data for empty state test"
            >
              <XCircle size={20} />
            </button>
            <div className="h-8 w-px bg-gray-100 mx-2" />
            <button className="flex items-center gap-3 p-1 rounded-full hover:bg-gray-50 transition-all pr-3">
              <img src={MOCK_USER.avatar} alt="User" className="w-8 h-8 rounded-full border border-gray-200" />
              <div className="text-left hidden lg:block">
                <p className="text-xs font-bold text-gray-900 leading-tight">{MOCK_USER.name}</p>
                <p className="text-[10px] font-medium text-gray-400 leading-tight uppercase tracking-wider">{role.replace('_', ' ')}</p>
              </div>
              <ChevronDown size={14} className="text-gray-400 hidden lg:block" />
            </button>
          </div>
        </header>

        <div className="p-4 lg:p-10">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, x: 10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -10 }}
              transition={{ duration: 0.2 }}
            >
              {renderContent()}
            </motion.div>
          </AnimatePresence>
        </div>
      </main>

      {role === UserRole.FIELD_WORKER && activeTab === 'daily-log' && (
        <div className="lg:hidden fixed bottom-6 right-6">
          <button className="w-14 h-14 bg-primary-500 text-white rounded-full shadow-xl shadow-primary-500/40 flex items-center justify-center active:scale-95 transition-all">
            <Plus size={24} />
          </button>
        </div>
      )}
    </div>
  );
}

