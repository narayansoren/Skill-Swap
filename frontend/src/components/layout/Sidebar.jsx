import { NavLink, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard, Users, UserCircle, Zap, ArrowLeftRight,
  Calendar, Bell, Star, Flag, LogOut, Shield
} from 'lucide-react';
import { useAuth } from '../../hooks/useAuth.js';

const navItems = [
  { to: '/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
  { to: '/browse', icon: Users, label: 'Browse Users' },
  { to: '/profile', icon: UserCircle, label: 'My Profile' },
  { to: '/skills', icon: Zap, label: 'My Skills' },
  { to: '/requests', icon: ArrowLeftRight, label: 'Swap Requests' },
  { to: '/sessions', icon: Calendar, label: 'Sessions' },
  { to: '/notifications', icon: Bell, label: 'Notifications' },
  { to: '/reviews', icon: Star, label: 'Reviews' },
];

const adminItems = [
  { to: '/admin', icon: Shield, label: 'Admin Dashboard' },
  { to: '/admin/users', icon: Users, label: 'Manage Users' },
  { to: '/admin/reports', icon: Flag, label: 'Reports' },
];

const Sidebar = ({ open, onClose }) => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  return (
    <aside
      className={`fixed lg:relative inset-y-0 left-0 z-30 w-64 bg-surface-200 border-r border-dark-border flex flex-col transition-transform duration-300 ${
        open ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
      }`}
    >
      {/* Brand */}
      <div className="h-16 flex items-center px-5 border-b border-dark-border flex-shrink-0">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary-500 to-violet-500 flex items-center justify-center">
            <Zap size={16} className="text-white" />
          </div>
          <span className="font-bold text-white text-lg">SkillSwap</span>
        </div>
      </div>

      {/* Nav */}
      <nav className="flex-1 overflow-y-auto p-3 space-y-1">
        {navItems.map(({ to, icon: Icon, label }) => (
          <NavLink
            key={to}
            to={to}
            end={to === '/dashboard'}
            onClick={onClose}
            className={({ isActive }) =>
              `sidebar-link ${isActive ? 'active' : ''}`
            }
          >
            <Icon size={18} />
            <span className="flex-1">{label}</span>
          </NavLink>
        ))}

        {user?.role === 'admin' && (
          <>
            <div className="divider" />
            <p className="px-3 text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">Admin</p>
            {adminItems.map(({ to, icon: Icon, label }) => (
              <NavLink
                key={to}
                to={to}
                end
                onClick={onClose}
                className={({ isActive }) =>
                  `sidebar-link ${isActive ? 'active' : ''}`
                }
              >
                <Icon size={18} />
                <span className="flex-1">{label}</span>
              </NavLink>
            ))}
          </>
        )}
      </nav>

      {/* Footer */}
      <div className="p-3 border-t border-dark-border">
        <button
          onClick={handleLogout}
          className="sidebar-link w-full text-rose-400 hover:bg-rose-500/10 hover:text-rose-400"
        >
          <LogOut size={18} /> Sign Out
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
