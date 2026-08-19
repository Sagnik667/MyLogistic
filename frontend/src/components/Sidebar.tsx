import React from 'react';
import { 
  LayoutDashboard, Package, Navigation, Warehouse, Truck, Users, 
  AlertTriangle, Network, PlaySquare, BarChart3, FileText, Settings, 
  ChevronDown, Activity 
} from 'lucide-react';

interface SidebarProps {
  currentTab: string;
  setCurrentTab: (tab: string) => void;
  user: { name: string; email: string; role: string } | null;
  alertCount: number;
}

export const Sidebar: React.FC<SidebarProps> = ({ currentTab, setCurrentTab, user, alertCount }) => {
  const navItems = [
    { id: 'command-centre', label: 'Command Centre', icon: LayoutDashboard },
    { id: 'shipments', label: 'Shipments', icon: Package },
    { id: 'tracking', label: 'Tracking', icon: Navigation, badge: 'Live', badgeColor: 'bg-emerald-500' },
    { id: 'inventory', label: 'Inventory', icon: Warehouse },
    { id: 'orders', label: 'Orders', icon: FileText },
    { id: 'warehouses', label: 'Warehouses', icon: Warehouse },
    { id: 'transporters', label: 'Transporters', icon: Truck },
    { id: 'customers', label: 'Customers', icon: Users },
    { id: 'alerts', label: 'Alerts', icon: AlertTriangle, count: alertCount },
    { id: 'impact', label: 'Impact Intelligence', icon: Network, highlight: true },
    { id: 'simulation', label: 'Simulation', icon: PlaySquare },
    { id: 'analytics', label: 'Analytics', icon: BarChart3 },
    { id: 'reports', label: 'Reports', icon: FileText },
    { id: 'settings', label: 'Settings', icon: Settings },
  ];

  // Filter navigation items by User Role per RBAC Requirement #1
  const role = user?.role || 'ADMIN';
  const filteredNavItems = navItems.filter(item => {
    if (role === 'CUSTOMER') {
      return ['command-centre', 'shipments', 'tracking', 'orders', 'alerts'].includes(item.id);
    }
    if (role === 'TRANSPORTER') {
      return ['command-centre', 'shipments', 'tracking', 'alerts'].includes(item.id);
    }
    if (role === 'WAREHOUSE') {
      return ['command-centre', 'inventory', 'shipments', 'orders', 'alerts'].includes(item.id);
    }
    return true; // ADMIN and MANUFACTURER see everything
  });

  return (
    <aside className="w-64 bg-white border-r border-slate-200 flex flex-col h-screen fixed left-0 top-0 z-30 select-none">
      {/* Brand Logo Header */}
      <div className="p-4 border-b border-slate-100 flex items-center gap-3">
        <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center text-white font-bold text-base shadow-sm shadow-blue-500/30">
          ML
        </div>
        <div className="min-w-0 flex-1">
          <h1 className="font-bold text-slate-900 leading-tight tracking-tight text-base truncate">MyLogistics</h1>
          <p className="text-[11px] text-slate-500 font-medium leading-tight">a supply chain visibility platform</p>
        </div>
      </div>

      {/* Nav Menu */}
      <div className="flex-1 overflow-y-auto py-3 px-3 space-y-0.5 custom-scrollbar">
        {filteredNavItems.map((item) => {
          const Icon = item.icon;
          const isActive = currentTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setCurrentTab(item.id)}
              className={`w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-sm font-medium transition-all ${
                isActive
                  ? 'bg-blue-600 text-white shadow-sm shadow-blue-500/20'
                  : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
              }`}
            >
              <div className="flex items-center gap-3">
                <Icon className={`w-4 h-4 ${isActive ? 'text-white' : 'text-slate-400'}`} />
                <span>{item.label}</span>
              </div>
              
              {item.badge && (
                <span className={`text-[10px] font-semibold text-white px-2 py-0.5 rounded-full ${item.badgeColor}`}>
                  {item.badge}
                </span>
              )}

              {item.count !== undefined && item.count > 0 && (
                <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${
                  isActive ? 'bg-white/20 text-white' : 'bg-red-500 text-white'
                }`}>
                  {item.count}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* System Status & Admin Profile Footer */}
      <div className="p-3 border-t border-slate-100 bg-slate-50/50 space-y-3">
        {/* System Status Widget */}
        <div className="bg-white p-3 rounded-lg border border-slate-200 shadow-2xs">
          <div className="flex items-center justify-between text-xs mb-1">
            <span className="font-semibold text-slate-700 flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
              All Systems Operational
            </span>
          </div>
          <div className="flex items-center justify-between text-[11px] text-slate-500">
            <span>Uptime</span>
            <span className="font-bold text-emerald-600">99.88%</span>
          </div>
        </div>

        {/* User Badge */}
        <div className="flex items-center gap-3 px-2 py-1.5">
          <div className="w-9 h-9 rounded-full bg-slate-900 text-white flex items-center justify-center font-semibold text-sm border border-slate-700">
            SB
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-semibold text-slate-900 truncate leading-tight">
              {user ? user.name : 'Sagnik Bhowmick'}
            </p>
            <p className="text-xs text-slate-500 font-medium capitalize">
              {user ? user.role.toLowerCase() : 'Admin'}
            </p>
          </div>
        </div>
      </div>
    </aside>
  );
};
