import { Check, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import AppointmentRow from '../../components/shared/AppointmentRow';
import Button from '../../components/ui/Button';
import Card from '../../components/ui/Card';
import Modal from '../../components/ui/Modal';
import Spinner from '../../components/ui/Spinner';
import { appointmentService } from '../../services/apiService';
import type { Appointment } from '../../types';

export default function AdminAppointments() {
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [loading, setLoading] = useState(true);
  const [cancelId, setCancelId] = useState<string | null>(null);
  const load = () => appointmentService.getAll().then((a) => { setAppointments(a); setLoading(false); });
  useEffect(() => { load(); }, []);
  const status = async (id: string, value: Appointment['status']) => { await appointmentService.updateStatus(id, value); toast.success('Holat yangilandi'); load(); };
  const cancel = async () => { if (!cancelId) return; await appointmentService.cancel(cancelId); toast.success('Qabul bekor qilindi'); setCancelId(null); load(); };
  if (loading) return <Spinner />;
  return <Card><h1 className="mb-4 text-2xl font-bold">Qabullar</h1><div className="overflow-x-auto"><table className="w-full"><thead className="bg-gray-50 text-xs uppercase text-gray-500"><tr><th className="px-6 py-3 text-left">Talon</th><th className="px-6 py-3 text-left">Bemor</th><th className="px-6 py-3 text-left">Shifokor</th><th className="px-6 py-3 text-left">Vaqt</th><th className="px-6 py-3 text-left">Holat</th><th className="px-6 py-3 text-left">Amallar</th></tr></thead><tbody>{appointments.length ? appointments.map((a) => <AppointmentRow key={a.id} appointment={a} actions={<div className="flex gap-2"><Button variant="outline" onClick={() => status(a.id, 'confirmed')}><Check size={14} />Tasdiq</Button><Button variant="danger" onClick={() => setCancelId(a.id)}><X size={14} />Bekor</Button></div>} />) : <tr><td colSpan={6} className="py-8 text-center">Ma'lumot topilmadi</td></tr>}</tbody></table></div><Modal open={!!cancelId} title="Qabulni bekor qilish" text="Bu amalni tasdiqlaysizmi?" onConfirm={cancel} onClose={() => setCancelId(null)} /></Card>;
}
