import { Play, Stethoscope } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import toast from 'react-hot-toast';
import { Link } from 'react-router-dom';
import AppointmentRow from '../../components/shared/AppointmentRow';
import Button from '../../components/ui/Button';
import Card from '../../components/ui/Card';
import Input from '../../components/ui/Input';
import Spinner from '../../components/ui/Spinner';
import { useAuth } from '../../context/AuthContext';
import { appointmentService } from '../../services/apiService';
import type { Appointment } from '../../types';

export default function DoctorAppointments() {
  const { doctorProfile } = useAuth();
  const [items, setItems] = useState<Appointment[]>([]);
  const [tab, setTab] = useState('all');
  const [date, setDate] = useState('');
  const [loading, setLoading] = useState(true);
  const load = () => doctorProfile && appointmentService.getByDoctor(doctorProfile.id).then((a) => { setItems(a); setLoading(false); });
  useEffect(() => { load(); }, [doctorProfile]);
  const filtered = useMemo(() => items.filter((a) => (!date || a.date === date) && (tab === 'all' || (tab === 'today' ? a.date === new Date().toISOString().slice(0, 10) : tab === 'pending' ? ['pending', 'confirmed'].includes(a.status) : tab === 'done' ? a.status === 'completed' : true))), [items, tab, date]);
  const start = async (id: string) => { await appointmentService.updateStatus(id, 'in_progress'); toast.success('Qabul boshlandi'); load(); };
  if (loading) return <Spinner />;
  return <Card><div className="mb-4 flex flex-wrap items-center justify-between gap-3"><h1 className="text-2xl font-bold">Qabullar</h1><Input type="date" value={date} onChange={(e) => setDate(e.target.value)} /></div><div className="mb-4 flex flex-wrap gap-2">{[['today', 'Bugun'], ['pending', 'Kutilayotgan'], ['all', 'Barcha'], ['done', 'Bajarilgan']].map(([k, v]) => <Button key={k} variant={tab === k ? 'primary' : 'outline'} onClick={() => setTab(k)}>{v}</Button>)}</div><div className="overflow-x-auto"><table className="w-full"><thead className="bg-gray-50 text-xs uppercase text-gray-500"><tr><th className="px-6 py-3 text-left">Talon</th><th className="px-6 py-3 text-left">Bemor</th><th className="px-6 py-3 text-left">Shifokor</th><th className="px-6 py-3 text-left">Vaqt</th><th className="px-6 py-3 text-left">Holat</th><th className="px-6 py-3 text-left">Amallar</th></tr></thead><tbody>{filtered.length ? filtered.map((a) => <AppointmentRow key={a.id} appointment={a} actions={<div className="flex gap-2"><Button variant="outline" onClick={() => start(a.id)}><Play size={14} />Qabul boshlash</Button><Link to={`/doctor/appointments/${a.id}/diagnose`}><Button><Stethoscope size={14} />Tashxis qo'yish</Button></Link></div>} />) : <tr><td colSpan={6} className="py-8 text-center">Ma'lumot topilmadi</td></tr>}</tbody></table></div></Card>;
}
