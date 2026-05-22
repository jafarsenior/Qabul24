import { CalendarDays, FileText, Home, LogOut, Menu, Stethoscope, X } from 'lucide-react';
import { useState } from 'react';
import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

export default function PatientLayout() {
  const { user, logout } = useAuth();
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();
  const links = [
    { to: '/patient/dashboard', label: 'Dashboard', icon: Home },
    { to: '/patient/doctors', label: 'Shifokorlar', icon: Stethoscope },
    { to: '/patient/appointments', label: 'Qabullarim', icon: CalendarDays },
    { to: '/patient/diagnoses', label: 'Tashxislar', icon: FileText },
  ];
  const signOut = () => { logout(); navigate('/login'); };

  return (
    <div className="min-h-screen bg-[#0A0F1A]">
      <header className="sticky top-0 z-40 border-b border-[rgba(255,255,255,0.06)] bg-[rgba(11,18,32,0.9)] backdrop-blur-xl no-print">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <div className="flex items-center gap-4">
            <button className="text-[#8FA8C8] hover:text-[#F0F6FF] md:hidden" onClick={() => setOpen(true)}><Menu size={20} /></button>
            <div className="flex items-center gap-2.5">
              <img className="w-50" src="/public/logo.png"/>
            </div>
          </div>

          <nav className="hidden items-center gap-1 md:flex">
            {links.map(({ to, label, icon: Icon }) => (
              <NavLink key={to} to={to} className={({ isActive }) =>
                `flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium transition-all ${isActive ? 'bg-[#0E7C5A]/15 text-[#00E5A0]' : 'text-[#8FA8C8] hover:text-[#F0F6FF] hover:bg-[#162135]'}`
              }>
                <Icon size={15} />{label}
              </NavLink>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <div className="hidden items-center gap-2 md:flex">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#0E7C5A]/15 text-xs font-bold text-[#00E5A0]">
                {user?.name?.split(' ').map((p:string) => p[0]).join('').slice(0,2).toUpperCase()}
              </div>
              <span className="text-sm text-[#8FA8C8]">{user?.name}</span>
            </div>
            <button onClick={signOut} className="flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm text-[#8FA8C8] hover:bg-red-500/10 hover:text-red-400 transition-all">
              <LogOut size={15} />
              <span className="hidden md:inline">Chiqish</span>
            </button>
          </div>
        </div>
      </header>

      {/* Mobile drawer */}
      {open && (
        <div className="fixed inset-0 z-50 md:hidden no-print">
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setOpen(false)} />
          <div className="absolute inset-y-0 left-0 w-72 bg-[#0B1220] p-5 border-r border-[rgba(255,255,255,0.06)]">
            <button className="mb-6 text-[#8FA8C8] hover:text-[#F0F6FF]" onClick={() => setOpen(false)}><X size={20} /></button>
            <nav className="space-y-1">
              {links.map(({ to, label, icon: Icon }) => (
                <NavLink key={to} to={to} onClick={() => setOpen(false)}
                  className={({ isActive }) => `flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium ${isActive ? 'bg-[#0E7C5A]/15 text-[#00E5A0]' : 'text-[#8FA8C8] hover:bg-[#162135] hover:text-[#F0F6FF]'}`}>
                  <Icon size={17} />{label}
                </NavLink>
              ))}
              <button onClick={signOut} className="flex w-full items-center gap-3 rounded-xl px-3 py-3 text-sm text-[#8FA8C8] hover:bg-red-500/10 hover:text-red-400">
                <LogOut size={17} />Chiqish
              </button>
            </nav>
          </div>
        </div>
      )}

      <main className="mx-auto max-w-6xl p-4 md:p-8"><Outlet /></main>
    </div>
  );
}
