import { zodResolver } from '@hookform/resolvers/zod';
import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import toast from 'react-hot-toast';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { z } from 'zod';
import Button from '../../components/ui/Button';
import Card from '../../components/ui/Card';
import Input, { Field, Textarea } from '../../components/ui/Input';
import Spinner from '../../components/ui/Spinner';
import { useAuth } from '../../context/AuthContext';
import { appointmentService, doctorService } from '../../services/apiService';
import type { Appointment, Doctor } from '../../types';

const schema = z.object({ date: z.string().min(1, 'Sana tanlang'), time: z.string().min(1, 'Vaqt tanlang'), reason: z.string().optional() });
type Form = z.infer<typeof schema>;

export default function BookAppointment() {
  const { id } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [doctor, setDoctor] = useState<Doctor | null>(null);
  const [slots, setSlots] = useState<string[]>([]);
  const [created, setCreated] = useState<Appointment | null>(null);
  const { register, handleSubmit, watch, setValue, formState: { errors, isSubmitting } } = useForm<Form>({ resolver: zodResolver(schema) });
  const date = watch('date'); const time = watch('time');
  useEffect(() => { if (id) doctorService.getById(id).then(setDoctor); }, [id]);
  useEffect(() => { if (id && date) doctorService.getAvailableSlots(id, date).then(setSlots); }, [id, date]);
  const submit = async (data: Form) => { if (!user || !doctor) return; const appt = await appointmentService.create({ patientId: user.id, patientName: user.name, patientPhone: user.phone, doctorId: doctor.id, date: data.date, time: data.time, reason: data.reason }); setCreated(appt); toast.success("Qabulga yozildingiz"); };
  if (!doctor) return <Spinner />;
  return <div className="space-y-6"><Card><h1 className="text-2xl font-bold">{doctor.name}</h1><p className="mt-2 text-gray-600">{doctor.specialty} · Xona № {doctor.roomNumber}</p></Card>{created ? <Card className="text-center"><h2 className="text-xl font-semibold text-green-700">Qabul muvaffaqiyatli yaratildi</h2><p className="mt-2 text-gray-600">{created.ticketNumber}</p><Link to={`/patient/appointments/${created.id}/ticket`}><Button className="mt-4">Talonni ko'rish</Button></Link></Card> : <Card><form onSubmit={handleSubmit(submit)} className="space-y-4"><Field label="Sana" error={errors.date?.message}><Input type="date" min={new Date().toISOString().slice(0, 10)} {...register('date')} /></Field>{date && <div><p className="mb-2 text-sm font-medium">Bo'sh vaqtlar</p><div className="flex flex-wrap gap-2">{slots.length ? slots.map((s) => <button type="button" key={s} onClick={() => setValue('time', s, { shouldValidate: true })} className={`rounded-lg px-3 py-2 text-sm ${time === s ? 'bg-[#0F6E56] text-white' : 'bg-green-50 text-green-700 hover:bg-green-100'}`}>{s}</button>) : <p className="text-sm text-gray-500">Ma'lumot topilmadi</p>}</div>{errors.time && <p className="mt-1 text-xs text-red-600">{errors.time.message}</p>}</div>}<Field label="Sabab"><Textarea rows={4} {...register('reason')} /></Field><Button disabled={isSubmitting}>Qabulga yozilish</Button></form></Card>}</div>;
}
