import React from 'react';
import { 
  LayoutDashboard, 
  Ticket, 
  Users, 
  BarChart3, 
  Settings, 
  LogOut,
  HelpCircle,
  Menu
} from 'lucide-react';

const SidebarItem = ({ icon: Icon, label, active = false }) => (
  <div className={`flex items-center gap-3 px-4 py-3 rounded-xl cursor-pointer transition-all duration-200 ${
    active 
      ? 'bg-brand-500 text-white shadow-lg shadow-brand-200' 
      : 'text-slate-500 hover:bg-slate-50 hover:text-brand-600'
  }`}>
    <Icon size={20} />
    <span className="font-medium">{label}</span>
  </div>
);

const Sidebar = () => {
  return (
    <aside className="w-64 h-screen bg-white border-r border-slate-100 flex flex-col sticky top-0">
      {/* Logo */}
      <div className="p-6 mb-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-brand-500 rounded-xl flex items-center justify-center text-white shadow-brand-100 shadow-lg">
            <Ticket size={24} />
          </div>
          <span className="text-xl font-bold text-slate-800 tracking-tight">Supportly</span>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-4 space-y-2">
        <SidebarItem icon={LayoutDashboard} label="Dashboard" active />
        <SidebarItem icon={Ticket} label="Tickets" />
        <SidebarItem icon={Users} label="Agents" />
        <SidebarItem icon={BarChart3} label="Analytics" />
        <div className="pt-4 pb-2 px-4 text-xs font-semibold text-slate-400 uppercase tracking-wider">
          System
        </div>
        <SidebarItem icon={Settings} label="Settings" />
        <SidebarItem icon={HelpCircle} label="Help Center" />
      </nav>

      {/* Bottom Profile */}
      <div className="p-4 border-t border-slate-100">
        <div className="flex items-center gap-3 p-2 rounded-xl hover:bg-slate-50 cursor-pointer transition-colors">
          <div className="w-10 h-10 rounded-full bg-slate-200 overflow-hidden">
            <img 
              src="https://api.dicebear.com/7.x/avataaars/svg?seed=Felix" 
              alt="User" 
              className="w-full h-full object-cover"
            />
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-semibold text-slate-800 truncate">Sahil Manjhi</p>
            <p className="text-xs text-slate-500 truncate">Admin</p>
          </div>
          <LogOut size={18} className="text-slate-400 hover:text-red-500 transition-colors" />
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
