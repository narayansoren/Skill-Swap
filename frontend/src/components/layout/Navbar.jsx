import { Bell, Menu, LogOut, ChevronDown } from 'lucide-react';
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth.js';
import Avatar from '../common/Avatar.jsx';
import { useQuery } from '@tanstack/react-query';
import { notificationApi } from '../../services/notification.api.js';

const Navbar = ({ onMenuClick }) => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [dropdownOpen, setDropdownOpen] = useState(false);

  const { data: notifData } = useQuery({
    queryKey: ['notifications', 'unread'],
    queryFn: () => notificationApi.getAll({ limit: 1 }),
    enabled: !!user,
    refetchInterval: 30000,
  });

  const unreadCount = notifData?.data?.meta?.unreadCount || 0;

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  return (
    <header className="h-16 bg-surface-200 border-b border-dark-border flex items-center px-4 gap-4 flex-shrink-0">
      <button
        onClick={onMenuClick}
        className="lg:hidden p-2 rounded-xl text-slate-400 hover:bg-surface-300 hover:text-white transition-colors"
      >
        <Menu size={20} />
      </button>

      <div className="flex-1" />

      {/* Notifications */}
      <Link
        to="/notifications"
        className="relative p-2 rounded-xl text-slate-400 hover:bg-surface-300 hover:text-white transition-colors"
      >
        <Bell size={20} />
        {unreadCount > 0 && (
          <span className="absolute top-1 right-1 w-4 h-4 bg-rose-500 text-white text-[9px] font-bold rounded-full flex items-center justify-center">
            {unreadCount > 9 ? '9+' : unreadCount}
          </span>
        )}
      </Link>

      {/* User dropdown */}
      <div className="relative">
        <button
          onClick={() => setDropdownOpen(!dropdownOpen)}
          className="flex items-center gap-2 px-2 py-1.5 rounded-xl hover:bg-surface-300 transition-colors"
        >
          <Avatar src={user?.avatar} name={user?.name} size="sm" />
          <span className="hidden sm:block text-sm font-medium text-slate-200">{user?.name}</span>
          <ChevronDown size={14} className="text-slate-400" />
        </button>

        {dropdownOpen && (
          <div className="absolute right-0 top-full mt-1 w-48 card shadow-card z-50">
            <Link
              to="/profile"
              onClick={() => setDropdownOpen(false)}
              className="flex items-center gap-2 px-3 py-2 text-sm text-slate-300 hover:bg-surface-300 rounded-lg transition-colors"
            >
              View Profile
            </Link>
            <button
              onClick={handleLogout}
              className="w-full flex items-center gap-2 px-3 py-2 text-sm text-rose-400 hover:bg-rose-500/10 rounded-lg transition-colors"
            >
              <LogOut size={14} /> Sign Out
            </button>
          </div>
        )}
      </div>
    </header>
  );
};

export default Navbar;
