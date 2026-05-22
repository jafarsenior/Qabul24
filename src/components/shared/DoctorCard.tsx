import { Star, Clock } from 'lucide-react';
import { Link } from 'react-router-dom';
import type { Doctor } from '../../types';
import Button from '../ui/Button';

export default function DoctorCard({ doctor, admin }: { doctor: Doctor; admin?: boolean }) {
  const initials = doctor.name.replace('Dr. ', '').split(' ').map((p) => p[0]).join('');
  const colors = ['from-emerald-500 to-teal-600', 'from-sky-500 to-blue-600', 'from-violet-500 to-purple-600', 'from-rose-500 to-pink-600'];
  const color = colors[doctor.id.charCodeAt(0) % colors.length];

  return (
    <div className="group rounded-2xl border border-[rgba(255,255,255,0.07)] bg-[#0F1827] p-5 transition-all duration-300 hover:border-[rgba(255,255,255,0.12)] hover:shadow-[0_8px_40px_rgba(0,0,0,0.4)]">
      <div className="flex items-start gap-4">
        <div className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br ${color} text-lg font-bold text-white shadow-lg`}>
          {initials}
        </div>
        <div className="min-w-0">
          <h3 className="font-semibold text-[#F0F6FF]">{doctor.name}</h3>
          <p className="mt-0.5 text-sm text-[#8FA8C8]">{doctor.specialty}</p>
          <div className="mt-1 flex items-center gap-1">
            <Star size={12} className="text-amber-400 fill-amber-400" />
            <span className="text-xs font-semibold text-amber-400">{doctor.rating}</span>
          </div>
        </div>
      </div>

      <div className="mt-4 space-y-2 rounded-xl bg-[#0A0F1A] p-3">
        <div className="flex justify-between text-xs">
          <span className="text-[#8FA8C8]">Bo'lim</span>
          <span className="font-medium text-[#F0F6FF]">{doctor.department}</span>
        </div>
        <div className="flex justify-between text-xs">
          <span className="text-[#8FA8C8]">Xona</span>
          <span className="font-medium text-[#F0F6FF]">№ {doctor.roomNumber}</span>
        </div>
        <div className="flex justify-between text-xs">
          <span className="text-[#8FA8C8]">Tajriba</span>
          <span className="font-medium text-[#F0F6FF]">{doctor.experience} yil</span>
        </div>
      </div>

      <div className="mt-4">
        {admin
          ? <Link to={`/admin/doctors/${doctor.id}/edit`}><Button variant="outline" className="w-full h-9 text-xs">Tahrirlash</Button></Link>
          : <Link to={`/patient/doctors/${doctor.id}/book`}><Button className="w-full h-9 text-xs">Qabulga yozilish</Button></Link>
        }
      </div>
    </div>
  );
}
