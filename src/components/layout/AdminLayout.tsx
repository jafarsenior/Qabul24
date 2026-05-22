import { CalendarDays, LayoutDashboard, LogOut, Mail, Menu, Stethoscope, Users, X, ChevronRight } from 'lucide-react';
import { useState } from 'react';
import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

export default function AdminLayout() {
  const { user, logout } = useAuth();
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();
  const links = user?.role === 'doctor'
    ? [
        { to: '/doctor/dashboard', label: 'Dashboard', icon: LayoutDashboard },
        { to: '/doctor/appointments', label: 'Qabullar', icon: CalendarDays },
        { to: '/doctor/patients', label: 'Bemorlar', icon: Users },
      ]
    : [
        { to: '/admin/dashboard', label: 'Dashboard', icon: LayoutDashboard },
        { to: '/admin/doctors', label: 'Shifokorlar', icon: Stethoscope },
        { to: '/admin/patients', label: 'Bemorlar', icon: Users },
        { to: '/admin/appointments', label: 'Qabullar', icon: CalendarDays },
        { to: '/admin/messages', label: 'Xabarlar', icon: Mail },
      ];

  const signOut = () => { logout(); navigate('/login'); };
  const initials = user?.name?.split(' ').map((p: string) => p[0]).join('').slice(0,2).toUpperCase() || 'U';

  return (
    <div className="min-h-screen bg-[#0A0F1A] md:flex">
      {/* Mobile toggle */}
      <button className="fixed left-4 top-4 z-50 rounded-xl bg-[#0F1827] border border-[rgba(255,255,255,0.08)] p-2.5 text-[#8FA8C8] hover:text-[#F0F6FF] md:hidden no-print" onClick={() => setOpen(true)}>
        <Menu size={20} />
      </button>

      {/* Backdrop */}
      {open && <div className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm md:hidden" onClick={() => setOpen(false)} />}

      {/* Sidebar */}
      <aside className={`fixed inset-y-0 left-0 z-50 flex w-64 flex-col border-r border-[rgba(255,255,255,0.06)] bg-[#0B1220] transition-transform duration-300 md:static md:translate-x-0 no-print ${open ? 'translate-x-0' : '-translate-x-full'}`}>
        {/* Logo */}
        <div className="flex items-center justify-between border-b border-[rgba(255,255,255,0.06)] px-6 py-5">
          <div className="flex items-center gap-2.5">
              <img className="w-50" src="/public/logo.png"/>
          </div>
          <button className="text-[#8FA8C8] hover:text-[#F0F6FF] md:hidden" onClick={() => setOpen(false)}><X size={18} /></button>
        </div>

        {/* User */}
        <div className="border-b border-[rgba(255,255,255,0.06)] px-4 py-4">
          <div className="flex items-center gap-3 rounded-xl bg-[#162135] px-3 py-3">
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-[#0E7C5A] to-[#00E5A0] text-xs font-bold text-white">
              {initials}
            </div>
            <div className="min-w-0">
              <p className="truncate text-sm font-semibold text-[#F0F6FF]">{user?.name}</p>
              <p className="text-xs text-[#8FA8C8] capitalize">{user?.role}</p>
            </div>
          </div>
        </div>

        {/* Nav */}
        <nav className="flex-1 space-y-1 px-3 py-4">
          <p className="mb-2 px-3 text-[10px] font-semibold uppercase tracking-widest text-[#8FA8C8]">Menyu</p>
          {links.map(({ to, label, icon: Icon }) => (
            <NavLink
              key={to} to={to}
              onClick={() => setOpen(false)}
              className={({ isActive }) =>
                `group flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-all duration-150 ${
                  isActive
                    ? 'bg-[#0E7C5A]/15 text-[#00E5A0]'
                    : 'text-[#8FA8C8] hover:bg-[#162135] hover:text-[#F0F6FF]'
                }`
              }
            >
              {({ isActive }) => <>
                <Icon size={17} />
                <span className="flex-1">{label}</span>
                {isActive && <ChevronRight size={14} />}
              </>}
            </NavLink>
          ))}
        </nav>

        {/* Logout */}
        <div className="border-t border-[rgba(255,255,255,0.06)] p-3">
          <button
            onClick={signOut}
            className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-[#8FA8C8] hover:bg-red-500/10 hover:text-red-400 transition-all duration-150"
          >
            <LogOut size={17} />
            Chiqish
          </button>
        </div>
      </aside>

      {/* Main */}
      <main className="min-w-0 flex-1 p-4 pt-16 md:p-8">
        <Outlet />
      </main>
    </div>
  );
}
