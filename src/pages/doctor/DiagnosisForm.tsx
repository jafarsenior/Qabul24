import { zodResolver } from '@hookform/resolvers/zod';
import { Plus, Trash2 } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useFieldArray, useForm } from 'react-hook-form';
import toast from 'react-hot-toast';
import { useNavigate, useParams } from 'react-router-dom';
import { z } from 'zod';
import Button from '../../components/ui/Button';
import Card from '../../components/ui/Card';
import Input, { Field, Textarea } from '../../components/ui/Input';
import Spinner from '../../components/ui/Spinner';
import { useAuth } from '../../context/AuthContext';
import { appointmentService } from '../../services/apiService';
import type { Appointment } from '../../types';

const med = z.object({
  name: z.string().min(1, 'Dori nomi'),
  dosage: z.string().min(1, 'Miqdor'),
  frequency: z.string().min(1, 'Chastota'),
  duration: z.string().min(1, 'Davomiylik'),
});

const schema = z.object({
  icdCode: z.string().min(2, 'ICD kod kiriting'),
  diseaseName: z.string().min(2, 'Kasallik nomi'),
  description: z.string().min(5, 'Tavsif kiriting'),
  severity: z.enum(['mild', 'moderate', 'severe']),
  medications: z.array(med).min(1, 'Kamida bitta dori'),
  recommendations: z.string().min(5, 'Tavsiyalar kiriting'),
  nextVisitDate: z.string().optional(),
});

type Form = z.infer<typeof schema>;

export default function DiagnosisForm() {
  const { id } = useParams();
  const { doctorProfile } = useAuth();
  const navigate = useNavigate();
  const [appt, setAppt] = useState<Appointment | null>(null);
  const { register, control, handleSubmit, formState: { errors, isSubmitting } } = useForm<Form>({
    resolver: zodResolver(schema),
    defaultValues: { severity: 'mild', medications: [{ name: '', dosage: '', frequency: '', duration: '' }] },
  });
  const { fields, append, remove } = useFieldArray({ control, name: 'medications' });

  useEffect(() => {
    if (id) appointmentService.getById(id).then(setAppt);
  }, [id]);

  const submit = async (data: Form) => {
    if (!appt || !doctorProfile) return;
    await appointmentService.addDiagnosis(appt.id, {
      ...data,
      appointmentId: appt.id,
      patientId: appt.patientId,
      doctorId: doctorProfile.id,
      doctorName: doctorProfile.name,
    });
    toast.success('Tashxis bemorga yuborildi');
    navigate('/doctor/appointments');
  };

  if (!appt) return <Spinner />;

  return (
    <div className="space-y-6">
      <Card>
        <h1 className="text-2xl font-bold">Tashxis qo'yish</h1>
        <p className="mt-2 text-gray-600">{appt.patientName} - {appt.date} {appt.time} - {appt.reason}</p>
      </Card>
      <Card>
        <form onSubmit={handleSubmit(submit)} className="grid gap-4">
          <div className="grid gap-4 md:grid-cols-2">
            <Field label="ICD kod" error={errors.icdCode?.message}><Input {...register('icdCode')} /></Field>
            <Field label="Kasallik nomi" error={errors.diseaseName?.message}><Input {...register('diseaseName')} /></Field>
          </div>
          <Field label="Tavsif" error={errors.description?.message}><Textarea rows={4} {...register('description')} /></Field>
          <div>
            <p className="mb-2 text-sm font-medium">Og'irlik darajasi</p>
            <div className="flex gap-3">
              {[
                ['mild', 'Engil'],
                ['moderate', "O'rta"],
                ['severe', "Og'ir"],
              ].map(([value, label]) => (
                <label key={value} className="flex items-center gap-2 rounded-lg border px-3 py-2 text-sm">
                  <input type="radio" value={value} {...register('severity')} />
                  {label}
                </label>
              ))}
            </div>
          </div>
          <div>
            <div className="mb-2 flex items-center justify-between">
              <b>Dorilar</b>
              <Button type="button" variant="outline" onClick={() => append({ name: '', dosage: '', frequency: '', duration: '' })}>
                <Plus size={14} />Dori qo'shish
              </Button>
            </div>
            {fields.map((field, index) => (
              <div key={field.id} className="mb-2 grid gap-2 md:grid-cols-5">
                <Input placeholder="Dori nomi" {...register(`medications.${index}.name`)} />
                <Input placeholder="Miqdor" {...register(`medications.${index}.dosage`)} />
                <Input placeholder="Chastota" {...register(`medications.${index}.frequency`)} />
                <Input placeholder="Davomiyligi" {...register(`medications.${index}.duration`)} />
                <Button type="button" variant="ghost" onClick={() => remove(index)}><Trash2 size={16} /></Button>
              </div>
            ))}
          </div>
          <Field label="Tavsiyalar" error={errors.recommendations?.message}><Textarea rows={4} {...register('recommendations')} /></Field>
          <Field label="Keyingi tashrif sanasi"><Input type="date" {...register('nextVisitDate')} /></Field>
          <Button disabled={isSubmitting}>Tashxis yuborish</Button>
        </form>
      </Card>
    </div>
  );
}
