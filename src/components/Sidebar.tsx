import React from 'react';
import { 
  LayoutDashboard, 
  HardHat, 
  Truck, 
  CalendarCheck, 
  FileText, 
  Settings, 
  LogOut,
  ChevronRight,
  Menu,
  X,
  Construction,
  TrendingUp
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { UserRole } from '../types';

interface SidebarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  role: UserRole;
  onLogout: () => void;
}

const NAV_ITEMS = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard, roles: [UserRole.ADMIN, UserRole.PROJECT_MANAGER, UserRole.DEPARTMENT_HEAD] },
  { id: 'sites', label: 'Sites', icon: Construction, roles: [UserRole.ADMIN, UserRole.PROJECT_MANAGER, UserRole.DEPARTMENT_HEAD] },
  { id: 'daily-log', label: 'Daily Log', icon: CalendarCheck, roles: [UserRole.FIELD_WORKER] },
  { id: 'monthly-sheet', label: 'My Timesheet', icon: FileText, roles: [UserRole.FIELD_WORKER] },
  { id: 'manpower', label: 'Manpower', icon: HardHat, roles: [UserRole.ADMIN, UserRole.PROJECT_MANAGER, UserRole.DEPARTMENT_HEAD] },
  { id: 'equipment', label: 'Equipment', icon: Truck, roles: [UserRole.ADMIN, UserRole.PROJECT_MANAGER, UserRole.DEPARTMENT_HEAD] },
  { id: 'timesheets', label: 'Approvals', icon: FileText, roles: [UserRole.ADMIN, UserRole.PROJECT_MANAGER, UserRole.DEPARTMENT_HEAD] },
  { id: 'reports', label: 'Reports', icon: TrendingUp, roles: [UserRole.ADMIN, UserRole.PROJECT_MANAGER] },
  { id: 'settings', label: 'Settings', icon: Settings, roles: [UserRole.ADMIN] },
];

export function Sidebar({ activeTab, setActiveTab, role, onLogout }: SidebarProps) {
  const [isOpen, setIsOpen] = React.useState(false);

  const filteredNav = NAV_ITEMS.filter(item => item.roles.includes(role));

  return (
    <>
      {/* Mobile Toggle */}
      <div className="lg:hidden fixed top-4 left-4 z-50">
        <button 
          onClick={() => setIsOpen(!isOpen)}
          className="p-2 bg-white rounded-lg shadow-subtle border border-gray-100"
        >
          {isOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {/* Sidebar Desktop */}
      <aside className={`
        fixed inset-y-0 left-0 z-40 w-64 bg-white border-r border-gray-100 transform transition-transform duration-300 ease-in-out
        lg:translate-x-0 ${isOpen ? 'translate-x-0' : '-translate-x-full'}
      `}>
        <div className="flex flex-col h-full">
          <div className="p-6">
            <div className="flex items-center gap-2 mb-8">
              <div className="w-8 h-8 bg-primary-500 rounded-lg flex items-center justify-center">
                <Truck className="text-white" size={18} />
              </div>
              <span className="font-display font-bold text-xl tracking-tight">EquipForce</span>
            </div>

            <nav className="space-y-1">
              {filteredNav.map((item) => (
                <button
                  key={item.id}
                  onClick={() => {
                    setActiveTab(item.id);
                    setIsOpen(false);
                  }}
                  className={`
                    w-full flex items-center justify-between px-4 py-3 rounded-xl transition-all duration-200
                    ${activeTab === item.id 
                      ? 'bg-primary-50 text-primary-600 font-medium' 
                      : 'text-gray-500 hover:bg-gray-50 hover:text-gray-900'}
                  `}
                >
                  <div className="flex items-center gap-3">
                    <item.icon size={18} />
                    <span>{item.label}</span>
                  </div>
                  {activeTab === item.id && (
                    <motion.div layoutId="active-nav" className="text-primary-500">
                      <ChevronRight size={14} />
                    </motion.div>
                  )}
                </button>
              ))}
            </nav>
          </div>

          <div className="mt-auto p-6 border-t border-gray-50">
            <button 
              onClick={onLogout}
              className="w-full flex items-center gap-3 px-4 py-3 text-gray-500 hover:text-red-500 transition-colors"
            >
              <LogOut size={18} />
              <span>Logout</span>
            </button>
          </div>
        </div>
      </aside>

      {/* Overlay Mobile */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black/20 backdrop-blur-sm z-30 lg:hidden"
          onClick={() => setIsOpen(false)}
        />
      )}
    </>
  );
}
