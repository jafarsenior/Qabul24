import { Calendar, CheckCircle, Clock, Users } from 'lucide-react';
import { useEffect, useState } from 'react';
import Card from '../../components/ui/Card';
import Spinner from '../../components/ui/Spinner';
import { useAuth } from '../../context/AuthContext';
import { appointmentService } from '../../services/apiService';
import type { Appointment } from '../../types';

export default function DoctorDashboard() {
  const { doctorProfile } = useAuth();
  const [items, setItems] = useState<Appointment[]>([]);
  const [loading, setLoading] = useState(true);
  useEffect(() => { if (doctorProfile) appointmentService.getByDoctor(doctorProfile.id).then((a) => { setItems(a); setLoading(false); }); }, [doctorProfile]);
  if (loading) return <Spinner />;
  const unique = new Set(items.map((a) => a.patientId)).size;
  const cards = [
    { Icon: Calendar, title: 'Jami qabullar', value: items.length },
    { Icon: Clock, title: 'Kutilmoqda', value: items.filter((a) => a.status === 'pending').length },
    { Icon: CheckCircle, title: 'Bajarilgan', value: items.filter((a) => a.status === 'completed').length },
    { Icon: Users, title: 'Bemorlar', value: unique },
  ];
  return <div><h1 className="mb-6 text-2xl font-bold">Shifokor dashboard</h1><div className="grid gap-4 md:grid-cols-4">{cards.map(({ Icon, title, value }) => <Card key={title}><Icon className="text-[#0F6E56]" /><p className="mt-3 text-sm text-gray-600">{title}</p><b className="text-2xl">{value}</b></Card>)}</div></div>;
}
