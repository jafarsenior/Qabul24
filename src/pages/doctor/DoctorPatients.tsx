import { useEffect, useState } from 'react';
import Card from '../../components/ui/Card';
import Spinner from '../../components/ui/Spinner';
import { useAuth } from '../../context/AuthContext';
import { appointmentService } from '../../services/apiService';
import type { Appointment } from '../../types';

export default function DoctorPatients() {
  const { doctorProfile } = useAuth();
  const [items, setItems] = useState<Appointment[]>([]);
  const [loading, setLoading] = useState(true);
  useEffect(() => { if (doctorProfile) appointmentService.getByDoctor(doctorProfile.id).then((a) => { setItems(a); setLoading(false); }); }, [doctorProfile]);
  if (loading) return <Spinner />;
  const patients = Array.from(new Map(items.map((a) => [a.patientId, a])).values());
  return <div><h1 className="mb-6 text-2xl font-bold">Bemorlar</h1><div className="grid gap-4 md:grid-cols-2">{patients.length ? patients.map((p) => <Card key={p.patientId}><h3 className="font-semibold">{p.patientName}</h3><p className="text-sm text-gray-600">{p.patientPhone}</p><p className="text-sm text-gray-600">Oxirgi sabab: {p.reason || '-'}</p></Card>) : <p>Ma'lumot topilmadi</p>}</div></div>;
}
