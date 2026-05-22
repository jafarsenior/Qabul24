import { CalendarCheck, FileText, Stethoscope, Clock } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Button from '../../components/ui/Button';
import Spinner from '../../components/ui/Spinner';
import { useAuth } from '../../context/AuthContext';
import { appointmentService } from '../../services/apiService';
import type { Appointment } from '../../types';

export default function PatientDashboard() {
  const { user } = useAuth();
  const [items, setItems] = useState<Appointment[]>([]);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    if (user) appointmentService.getByPatient(user.id).then((a) => { setItems(a); setLoading(false); });
  }, [user]);
  if (loading) return <Spinner />;

  const upcoming = items.filter(a => a.status === 'confirmed' || a.status === 'pending');
  const diagnosed = items.filter(a => a.diagnosis);

  const cards = [
    { Icon: CalendarCheck, title: 'Jami qabullar', value: items.length, color: 'text-emerald-400', bg: 'bg-emerald-500/10' },
    { Icon: FileText, title: 'Tashxislar', value: diagnosed.length, color: 'text-sky-400', bg: 'bg-sky-500/10' },
    { Icon: Clock, title: 'Kutilayotgan', value: upcoming.length, color: 'text-amber-400', bg: 'bg-amber-500/10' },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-[#F0F6FF]" style={{fontFamily:'Sora,sans-serif'}}>
          Xush kelibsiz, {user?.name?.split(' ')[0]}
        </h1>
        <p className="mt-1 text-sm text-[#8FA8C8]">Sizning tibbiy hisobingiz</p>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        {cards.map(({ Icon, title, value, color, bg }) => (
          <div key={title} className="rounded-2xl border border-[rgba(255,255,255,0.07)] bg-[#0F1827] p-5">
            <div className={`inline-flex rounded-xl p-2.5 ${bg}`}>
              <Icon className={color} size={20} />
            </div>
            <p className="mt-4 text-sm text-[#8FA8C8]">{title}</p>
            <p className="mt-1 text-3xl font-bold text-[#F0F6FF]" style={{fontFamily:'Sora,sans-serif'}}>{value}</p>
          </div>
        ))}
      </div>

      <div className="rounded-2xl border border-[rgba(0,229,160,0.15)] bg-gradient-to-r from-[#0E7C5A]/10 to-transparent p-6">
        <div className="flex items-center justify-between">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <Stethoscope size={18} className="text-[#00E5A0]" />
              <span className="text-sm font-semibold text-[#00E5A0]">Yangi qabul</span>
            </div>
            <p className="text-[#F0F6FF] font-medium">Shifokor tanlang va qabulga yoziling</p>
            <p className="mt-1 text-sm text-[#8FA8C8]">O'z mutaxassingizni toping</p>
          </div>
          <Link to="/patient/doctors">
            <Button className="shrink-0">Shifokor tanlash</Button>
          </Link>
        </div>
      </div>

      {upcoming.length > 0 && (
        <div className="rounded-2xl border border-[rgba(255,255,255,0.07)] bg-[#0F1827]">
          <div className="border-b border-[rgba(255,255,255,0.06)] px-6 py-5">
            <h2 className="font-semibold text-[#F0F6FF]">Yaqinlashayotgan qabullar</h2>
          </div>
          <div className="divide-y divide-[rgba(255,255,255,0.04)]">
            {upcoming.slice(0,3).map(a => (
              <div key={a.id} className="flex items-center justify-between px-6 py-4">
                <div>
                  <p className="text-sm font-semibold text-[#F0F6FF]">{a.doctorName}</p>
                  <p className="mt-0.5 text-xs text-[#8FA8C8]">{a.date} · {a.time}</p>
                </div>
                <span className="text-xs font-semibold text-[#00E5A0]">{a.ticketNumber}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
