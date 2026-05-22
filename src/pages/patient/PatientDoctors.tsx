import { Search } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import DoctorCard from '../../components/shared/DoctorCard';
import Input from '../../components/ui/Input';
import Spinner from '../../components/ui/Spinner';
import { doctorService } from '../../services/apiService';
import type { Doctor } from '../../types';

export default function PatientDoctors() {
  const [doctors, setDoctors] = useState<Doctor[]>([]);
  const [q, setQ] = useState('');
  const [spec, setSpec] = useState('');
  const [loading, setLoading] = useState(true);
  useEffect(() => { doctorService.getAll().then((d) => { setDoctors(d); setLoading(false); }); }, []);
  const specs = Array.from(new Set(doctors.map((d) => d.specialty)));
  const filtered = useMemo(() => doctors.filter((d) => (!spec || d.specialty === spec) && `${d.name} ${d.specialty}`.toLowerCase().includes(q.toLowerCase())), [doctors, q, spec]);
  if (loading) return <Spinner />;
  return <div><h1 className="mb-6 text-2xl font-bold">Shifokorlar</h1><div className="mb-5 grid gap-3 md:grid-cols-[1fr_240px]"><div className="relative"><Search className="absolute left-3 top-1/2 -translate-y-1/2 text-[#8FA8C8]" size={18} /><Input className="pl-10" placeholder="Ism yoki mutaxassislik bo'yicha qidirish" value={q} onChange={(e) => setQ(e.target.value)} /></div><select className="w-full rounded-xl border border-[rgba(255,255,255,0.08)] bg-[#0A0F1A] px-4 py-2.5 text-sm text-[#F0F6FF] outline-none transition-all duration-200 focus:border-[#00E5A0]/40 focus:bg-[#0d1526] focus:ring-2 focus:ring-[#00E5A0]/10" value={spec} onChange={(e) => setSpec(e.target.value)}><option value="">Barcha mutaxassisliklar</option>{specs.map((s) => <option key={s}>{s}</option>)}</select></div><div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">{filtered.length ? filtered.map((d) => <DoctorCard key={d.id} doctor={d} />) : <p>Ma'lumot topilmadi</p>}</div></div>;
}
