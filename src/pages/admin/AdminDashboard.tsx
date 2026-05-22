import { Calendar, Clock, Stethoscope, TrendingUp, Users } from 'lucide-react';
import { useEffect, useState } from 'react';
import AppointmentRow from '../../components/shared/AppointmentRow';
import Spinner from '../../components/ui/Spinner';
import { appointmentService, statsService } from '../../services/apiService';
import type { Appointment } from '../../types';

export default function AdminDashboard() {
  const [stats, setStats] = useState({ doctors: 0, patients: 0, today: 0, pending: 0 });
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    Promise.all([statsService.dashboard(), appointmentService.getAll()])
      .then(([s, a]) => { setStats(s); setAppointments(a); setLoading(false); });
  }, []);
  if (loading) return <Spinner />;

  const cards = [
    { Icon: Stethoscope, title: 'Jami shifokorlar', value: stats.doctors, color: 'text-emerald-400', bg: 'bg-emerald-500/10', trend: '+2 bu oy' },
    { Icon: Users, title: 'Jami bemorlar', value: stats.patients, color: 'text-sky-400', bg: 'bg-sky-500/10', trend: '+18 bu hafta' },
    { Icon: Calendar, title: 'Bugungi qabullar', value: stats.today, color: 'text-violet-400', bg: 'bg-violet-500/10', trend: 'Faol' },
    { Icon: Clock, title: 'Kutilayotgan', value: stats.pending, color: 'text-amber-400', bg: 'bg-amber-500/10', trend: 'Tasdiqlash kerak' },
  ];

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-[#F0F6FF]" style={{fontFamily:'Sora,sans-serif'}}>Admin Dashboard</h1>
          <p className="mt-1 text-sm text-[#8FA8C8]">Tizim umumiy ko'rinishi</p>
        </div>
        <div className="flex items-center gap-2 rounded-xl border border-[rgba(255,255,255,0.07)] bg-[#0F1827] px-4 py-2">
          <TrendingUp size={15} className="text-[#00E5A0]" />
          <span className="text-sm text-[#8FA8C8]">Bugun</span>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-4">
        {cards.map(({ Icon, title, value, color, bg, trend }) => (
          <div key={title} className="rounded-2xl border border-[rgba(255,255,255,0.07)] bg-[#0F1827] p-5">
            <div className="flex items-start justify-between">
              <div className={`rounded-xl p-2.5 ${bg}`}>
                <Icon className={color} size={20} />
              </div>
              <span className={`rounded-full px-2.5 py-1 text-[10px] font-semibold ${bg} ${color}`}>{trend}</span>
            </div>
            <p className="mt-4 text-sm text-[#8FA8C8]">{title}</p>
            <p className="mt-1 text-3xl font-bold text-[#F0F6FF]" style={{fontFamily:'Sora,sans-serif'}}>{value}</p>
          </div>
        ))}
      </div>

      <div className="rounded-2xl border border-[rgba(255,255,255,0.07)] bg-[#0F1827]">
        <div className="flex items-center justify-between border-b border-[rgba(255,255,255,0.06)] px-6 py-5">
          <h2 className="font-semibold text-[#F0F6FF]">Bugungi qabullar</h2>
          <span className="rounded-full bg-[#0E7C5A]/15 px-3 py-1 text-xs font-semibold text-[#00E5A0]">{appointments.length} ta</span>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-[rgba(255,255,255,0.04)]">
                {['Talon', 'Bemor', 'Shifokor', 'Vaqt', 'Holat', 'Amallar'].map(h => (
                  <th key={h} className="px-6 py-3.5 text-left text-[11px] font-semibold uppercase tracking-wider text-[#8FA8C8]">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {appointments.length
                ? appointments.map((a) => <AppointmentRow key={a.id} appointment={a} />)
                : <tr><td colSpan={6} className="py-12 text-center text-sm text-[#8FA8C8]">Ma'lumot topilmadi</td></tr>
              }
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
