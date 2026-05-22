import { UserRound } from 'lucide-react';
import { useEffect, useState } from 'react';
import Card from '../../components/ui/Card';
import Spinner from '../../components/ui/Spinner';
import { userService } from '../../services/apiService';
import type { User } from '../../types';

export default function AdminPatients() {
  const [patients, setPatients] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  useEffect(() => { userService.getPatients().then((p) => { setPatients(p); setLoading(false); }); }, []);
  if (loading) return <Spinner />;
  return <div><h1 className="mb-6 text-2xl font-bold">Bemorlar</h1><div className="grid gap-4 md:grid-cols-2">{patients.length ? patients.map((p) => <Card key={p.id}><UserRound className="text-[#0F6E56]" /><h3 className="mt-3 font-semibold">{p.name}</h3><p className="text-sm text-gray-600">{p.email}</p><p className="text-sm text-gray-600">{p.phone}</p></Card>) : <p>Ma'lumot topilmadi</p>}</div></div>;
}
