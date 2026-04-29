import React from 'react';
import { 
  ShieldCheck, 
  ScanFace, 
  KeyRound, 
  Fingerprint, 
  ArrowRight,
  HardHat,
  Monitor,
  Lock
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { UserRole } from '../types';

interface LoginProps {
  onLogin: (role: UserRole) => void;
}

export function Login({ onLogin }: LoginProps) {
  const [method, setMethod] = React.useState<'password' | 'otp' | 'face'>('password');
  const [selectedRole, setSelectedRole] = React.useState<UserRole>(UserRole.ADMIN);
  const [isLoading, setIsLoading] = React.useState(false);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    // Simulate network delay
    setTimeout(() => {
      onLogin(selectedRole);
      setIsLoading(false);
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-6 relative overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none opacity-40">
        <div className="absolute -top-24 -left-24 w-96 h-96 bg-primary-200 rounded-full blur-3xl" />
        <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-primary-300 rounded-full blur-3xl" />
      </div>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md bg-white rounded-[40px] shadow-2xl border border-gray-100 overflow-hidden relative z-10"
      >
        <div className="p-10">
          <header className="text-center space-y-3 mb-10">
            <div className="w-16 h-16 bg-primary-500 text-white rounded-[20px] shadow-xl shadow-primary-500/30 flex items-center justify-center mx-auto mb-6">
              <ShieldCheck size={32} />
            </div>
            <h1 className="font-display text-3xl font-bold text-gray-900 tracking-tight">EquipForce</h1>
            <p className="text-sm text-gray-500 font-medium">Enterprise Resource Management</p>
          </header>

          {/* Role Selector */}
          <div className="bg-gray-100 p-1.5 rounded-2xl flex gap-1 mb-8">
            <button 
              onClick={() => setSelectedRole(UserRole.ADMIN)}
              className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-xl text-xs font-bold transition-all ${
                selectedRole === UserRole.ADMIN ? 'bg-white shadow-sm text-primary-600' : 'text-gray-500'
              }`}
            >
              <Monitor size={14} />
              Admin Portal
            </button>
            <button 
              onClick={() => setSelectedRole(UserRole.FIELD_WORKER)}
              className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-xl text-xs font-bold transition-all ${
                selectedRole === UserRole.FIELD_WORKER ? 'bg-white shadow-sm text-primary-600' : 'text-gray-500'
              }`}
            >
              <HardHat size={14} />
              Worker App
            </button>
          </div>

          <form onSubmit={handleLogin} className="space-y-6">
            <AnimatePresence mode="wait">
              {method === 'password' && (
                <motion.div 
                  key="password"
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 10 }}
                  className="space-y-4"
                >
                  <div className="space-y-2">
                    <label className="text-[10px] uppercase font-bold text-gray-400 tracking-widest px-1">Organization Email</label>
                    <div className="relative">
                      <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">
                        <KeyRound size={18} />
                      </div>
                      <input 
                        type="email" 
                        required
                        placeholder="name@company.com"
                        className="w-full bg-gray-50 border-none rounded-2xl py-4 pl-12 pr-4 text-sm focus:ring-2 focus:ring-primary-500/20 outline-none transition-all"
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] uppercase font-bold text-gray-400 tracking-widest px-1">Access Pin/Password</label>
                    <div className="relative">
                      <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">
                        <Lock size={18} />
                      </div>
                      <input 
                        type="password" 
                        required
                        placeholder="••••••••"
                        className="w-full bg-gray-50 border-none rounded-2xl py-4 pl-12 pr-4 text-sm focus:ring-2 focus:ring-primary-500/20 outline-none transition-all"
                      />
                    </div>
                  </div>
                </motion.div>
              )}

              {method === 'face' && (
                <motion.div 
                  key="face"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className="text-center py-8 space-y-6"
                >
                  <div className="w-32 h-32 border-2 border-dashed border-primary-300 rounded-[40px] flex items-center justify-center mx-auto text-primary-500 relative">
                    <ScanFace size={48} className="animate-pulse" />
                    <div className="absolute inset-0 bg-primary-500/5 rounded-[40px] border-2 border-primary-500 animate-[ping_3s_infinite]" />
                  </div>
                  <div className="space-y-1">
                    <p className="text-sm font-bold text-gray-900">Scanning for Face Recognition...</p>
                    <p className="text-xs text-gray-400">Position your face in the camera frame</p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            <button 
              type="submit"
              disabled={isLoading}
              className="w-full py-4 bg-primary-500 text-white rounded-[20px] font-bold text-sm shadow-xl shadow-primary-500/20 hover:bg-primary-600 active:scale-[0.98] transition-all flex items-center justify-center gap-2 group disabled:opacity-70"
            >
              {isLoading ? (
                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              ) : (
                <>
                  Enter Dashboard
                  <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                </>
              )}
            </button>
          </form>

          <div className="mt-10 pt-8 border-t border-gray-50 flex items-center justify-between">
            <span className="text-xs font-bold text-gray-400 uppercase tracking-widest">Secure Options</span>
            <div className="flex gap-4">
              <button 
                onClick={() => setMethod('face')}
                className={`p-2 rounded-xl transition-all ${method === 'face' ? 'bg-primary-50 text-primary-500' : 'text-gray-300 hover:text-gray-600'}`}
                title="Face ID"
              >
                <ScanFace size={20} />
              </button>
              <button 
                onClick={() => setMethod('otp')}
                className={`p-2 rounded-xl transition-all ${method === 'otp' ? 'bg-primary-50 text-primary-500' : 'text-gray-300 hover:text-gray-600'}`}
                title="OTP Fallback"
              >
                <Fingerprint size={20} />
              </button>
              <button 
                onClick={() => setMethod('password')}
                className={`p-2 rounded-xl transition-all ${method === 'password' ? 'bg-primary-50 text-primary-500' : 'text-gray-300 hover:text-gray-600'}`}
                title="Password"
              >
                <KeyRound size={20} />
              </button>
            </div>
          </div>
        </div>
      </motion.div>

      <footer className="absolute bottom-8 text-center w-full">
        <p className="text-[10px] font-bold text-gray-400 uppercase tracking-[0.2em]">
          EquipForce Security Systems © 2026
        </p>
      </footer>
    </div>
  );
}
