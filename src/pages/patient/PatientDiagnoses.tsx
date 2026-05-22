import { FileSearch } from 'lucide-react';
import { useEffect, useState } from 'react';
import DiagnosisCard from '../../components/shared/DiagnosisCard';
import Card from '../../components/ui/Card';
import Spinner from '../../components/ui/Spinner';
import { useAuth } from '../../context/AuthContext';
import { appointmentService } from '../../services/apiService';
import type { Appointment } from '../../types';

export default function PatientDiagnoses() {
  const { user } = useAuth();
  const [items, setItems] = useState<Appointment[]>([]);
  const [loading, setLoading] = useState(true);
  useEffect(() => { if (user) appointmentService.getByPatient(user.id).then((a) => { setItems(a.filter((x) => x.diagnosis)); setLoading(false); }); }, [user]);
  if (loading) return <Spinner />;
  return <div><h1 className="mb-6 text-2xl font-bold">Tashxislar</h1><div className="grid gap-4">{items.length ? items.map((appointment) => <DiagnosisCard key={appointment.id} appointment={appointment} />) : <Card className="text-center text-gray-500"><FileSearch className="mx-auto mb-2" />Ma'lumot topilmadi</Card>}</div></div>;
}
