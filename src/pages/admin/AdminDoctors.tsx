import { Plus } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import DoctorCard from '../../components/shared/DoctorCard';
import Button from '../../components/ui/Button';
import Spinner from '../../components/ui/Spinner';
import { doctorService } from '../../services/apiService';
import type { Doctor } from '../../types';

export default function AdminDoctors() {
  const [doctors, setDoctors] = useState<Doctor[]>([]);
  const [loading, setLoading] = useState(true);
  useEffect(() => { doctorService.getAll().then((d) => { setDoctors(d); setLoading(false); }); }, []);
  if (loading) return <Spinner />;
  return <div><div className="mb-6 flex items-center justify-between"><h1 className="text-2xl font-bold">Shifokorlar</h1><Link to="/admin/doctors/new"><Button><Plus size={16} />Qo'shish</Button></Link></div><div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">{doctors.length ? doctors.map((d) => <DoctorCard key={d.id} doctor={d} admin />) : <p className="text-gray-500">Ma'lumot topilmadi</p>}</div></div>;
}
