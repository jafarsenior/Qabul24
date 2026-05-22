import { zodResolver } from '@hookform/resolvers/zod';
import { Save } from 'lucide-react';
import { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import toast from 'react-hot-toast';
import { useNavigate, useParams } from 'react-router-dom';
import { z } from 'zod';
import Button from '../../components/ui/Button';
import Card from '../../components/ui/Card';
import Input, { Field, PasswordInput } from '../../components/ui/Input';
import { doctorService } from '../../services/apiService';

const schema = z.object({
  name: z.string().min(3, 'Ism kiriting'),
  email: z.email("Email noto'g'ri"),
  phone: z.string().min(9, 'Telefon kiriting'),
  specialty: z.string().min(2, 'Mutaxassislik kiriting'),
  department: z.string().min(2, "Bo'lim kiriting"),
  experience: z.coerce.number().min(0, "Noto'g'ri"),
  rating: z.coerce.number().min(1).max(5),
  roomNumber: z.string().min(1, 'Xona kiriting'),
  password: z.string().optional(),
});

type Form = z.infer<typeof schema>;

const defaultSchedule = [
  { dayOfWeek: 1, startTime: '09:00', endTime: '17:00', slotDurationMinutes: 30 as const },
  { dayOfWeek: 3, startTime: '09:00', endTime: '17:00', slotDurationMinutes: 30 as const },
  { dayOfWeek: 5, startTime: '09:00', endTime: '14:00', slotDurationMinutes: 30 as const },
];

const fields = [
  { name: 'name', label: "To'liq ism" },
  { name: 'email', label: 'Email' },
  { name: 'phone', label: 'Telefon' },
  { name: 'specialty', label: 'Mutaxassislik' },
  { name: 'department', label: "Bo'lim" },
  { name: 'experience', label: 'Tajriba', type: 'number' },
  { name: 'rating', label: 'Reyting', type: 'number', step: '0.1' },
  { name: 'roomNumber', label: 'Xona' },
] as const;

export default function AdminDoctorForm() {
  const { id } = useParams();
  const navigate = useNavigate();
  const {
    register,
    reset,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<Form>({
    resolver: zodResolver(schema) as never,
    defaultValues: { rating: 4.5, experience: 1, password: '' },
  });

  useEffect(() => {
    if (!id) return;

    doctorService.getById(id).then((doctor) => {
      if (doctor) reset({ ...doctor, password: '' });
    });
  }, [id, reset]);

  const submit = async ({ password, ...data }: Form) => {
    const trimmedPassword = password?.trim();

    if (!id && (!trimmedPassword || trimmedPassword.length < 6)) {
      setError('password', { message: "Parol kamida 6 belgi bo'lishi kerak" });
      return;
    }

    if (id && trimmedPassword && trimmedPassword.length < 6) {
      setError('password', { message: "Yangi parol kamida 6 belgi bo'lishi kerak" });
      return;
    }

    const payload = {
      ...data,
      ...(trimmedPassword ? { password: trimmedPassword } : {}),
      id: id || `d${Date.now()}`,
      userId: `u${Date.now()}`,
      schedule: defaultSchedule,
    };

    if (id) {
      await doctorService.update(id, payload);
    } else {
      await doctorService.save(payload);
    }

    toast.success(id ? 'Shifokor yangilandi' : 'Shifokor yaratildi');
    navigate('/admin/doctors');
  };

  return (
    <Card className="max-w-2xl">
      <h1 className="mb-6 text-2xl font-bold">{id ? 'Shifokorni tahrirlash' : "Shifokor qo'shish"}</h1>
      <form onSubmit={handleSubmit(submit)} className="grid gap-4 md:grid-cols-2">
        {fields.map((field) => (
          <Field key={field.name} label={field.label} error={errors[field.name]?.message as string | undefined}>
            <Input
              type={'type' in field ? field.type : 'text'}
              step={'step' in field ? field.step : undefined}
              {...register(field.name)}
            />
          </Field>
        ))}

        <Field
          label={id ? 'Yangi parol (ixtiyoriy)' : 'Parol'}
          error={errors.password?.message}
        >
          <PasswordInput
            {...register('password')}
            placeholder={id ? "Bo'sh qoldirilsa parol o'zgarmaydi" : 'Kamida 6 ta belgi'}
          />
        </Field>

        <Button disabled={isSubmitting} className="md:col-span-2">
          <Save size={16} />
          Saqlash
        </Button>
      </form>
    </Card>
  );
}
