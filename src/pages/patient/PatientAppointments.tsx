import { X } from 'lucide-react';
import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import AppointmentRow from '../../components/shared/AppointmentRow';
import Button from '../../components/ui/Button';
import Card from '../../components/ui/Card';
import Modal from '../../components/ui/Modal';
import Spinner from '../../components/ui/Spinner';
import { useAuth } from '../../context/AuthContext';
import { appointmentService } from '../../services/apiService';
import type { Appointment } from '../../types';

export default function PatientAppointments() {
  const { user } = useAuth();
  const [items, setItems] = useState<Appointment[]>([]);
  const [cancelId, setCancelId] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const load = () => user && appointmentService.getByPatient(user.id).then((a) => { setItems(a); setLoading(false); });
  useEffect(() => { load(); }, [user]);
  const cancel = async () => { if (!cancelId) return; await appointmentService.cancel(cancelId); toast.success('Qabul bekor qilindi'); setCancelId(null); load(); };
  if (loading) return <Spinner />;
  return <Card><h1 className="mb-4 text-2xl font-bold">Qabullarim</h1><div className="overflow-x-auto"><table className="w-full"><thead className="bg-gray-50 text-xs uppercase text-gray-500"><tr><th className="px-6 py-3 text-left">Talon</th><th className="px-6 py-3 text-left">Bemor</th><th className="px-6 py-3 text-left">Shifokor</th><th className="px-6 py-3 text-left">Vaqt</th><th className="px-6 py-3 text-left">Holat</th><th className="px-6 py-3 text-left">Amallar</th></tr></thead><tbody>{items.length ? items.map((a) => <AppointmentRow key={a.id} appointment={a} actions={<div className="flex gap-2"><a href={`/patient/appointments/${a.id}/ticket`}><Button variant="outline">Talon</Button></a><Button variant="danger" onClick={() => setCancelId(a.id)}><X size={14} />Bekor</Button></div>} />) : <tr><td colSpan={6} className="py-8 text-center">Ma'lumot topilmadi</td></tr>}</tbody></table></div><Modal open={!!cancelId} title="Qabulni bekor qilish" text="Bu amalni tasdiqlaysizmi?" onConfirm={cancel} onClose={() => setCancelId(null)} /></Card>;
}
