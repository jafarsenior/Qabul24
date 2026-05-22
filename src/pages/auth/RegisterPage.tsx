import { zodResolver } from '@hookform/resolvers/zod';
import { ArrowLeft } from 'lucide-react';
import { useForm } from 'react-hook-form';
import toast from 'react-hot-toast';
import { Link, useNavigate } from 'react-router-dom';
import { z } from 'zod';
import Button from '../../components/ui/Button';
import Input, { Field, PasswordInput } from '../../components/ui/Input';
import { useAuth } from '../../context/AuthContext';

const schema = z.object({
  name: z.string().min(3, 'Ism kamida 3 belgi'),
  email: z.email("Email noto'g'ri"),
  phone: z.string().min(9, 'Telefon kiriting'),
  password: z.string().min(6, 'Parol kamida 6 belgi'),
  confirm: z.string()
}).refine(d => d.password === d.confirm, { path: ['confirm'], message: 'Parollar mos emas' });
type Form = z.infer<typeof schema>;

export default function RegisterPage() {
  const { register: signUp } = useAuth();
  const navigate = useNavigate();
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<Form>({ resolver: zodResolver(schema) });
  const submit = async (data: Form) => {
    try { await signUp(data); toast.success("Ro'yxatdan o'tdingiz"); navigate('/'); }
    catch (e) { toast.error(e instanceof Error ? e.message : 'Xatolik'); }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#0A0F1A] p-4 py-12">
      <div className="pointer-events-none fixed inset-0">
        <div className="absolute top-0 right-1/3 h-96 w-96 rounded-full bg-[#0E7C5A] opacity-8 blur-[140px]" />
      </div>
      <div className="relative w-full max-w-lg">
        <Link
          to="/"
          className="mb-6 inline-flex items-center gap-2 rounded-xl border border-[rgba(255,255,255,0.1)] bg-white/[0.03] px-4 py-2 text-sm font-semibold text-[#8FA8C8] transition-colors hover:border-[#00E5A0]/40 hover:bg-[#00E5A0]/5 hover:text-[#F0F6FF]"
        >
          <ArrowLeft size={16} />
          Bosh sahifa
        </Link>

        <div className="mb-8 text-center">
          <img src="/public/logo.png"/>
          <h1 className="text-2xl font-bold text-[#F0F6FF]" style={{fontFamily:'Sora,sans-serif'}}>Ro'yxatdan o'tish</h1>
          <p className="mt-1.5 text-sm text-[#8FA8C8]">Bemor akkauntini yarating</p>
        </div>

        <div className="rounded-2xl border border-[rgba(255,255,255,0.07)] bg-[#0F1827] p-8 shadow-[0_20px_60px_rgba(0,0,0,0.4)]">
          <form onSubmit={handleSubmit(submit)} className="grid gap-5">
            <Field label="To'liq ism" error={errors.name?.message}>
              <Input {...register('name')} placeholder="Ism va familiya" />
            </Field>
            <Field label="Email" error={errors.email?.message}>
              <Input {...register('email')} placeholder="email@example.com" />
            </Field>
            <Field label="Telefon" error={errors.phone?.message}>
              <Input {...register('phone')} placeholder="+998 90 000 00 00" />
            </Field>
            <div className="rounded-xl border border-[rgba(0,229,160,0.15)] bg-[#00E5A0]/5 p-3">
              <p className="text-xs text-[#00E5A0]">ℹ️ Siz bemor sifatida ro'yxatdan o'tasiz. Shifokorlar admin tomonidan qo'shiladi.</p>
            </div>
            <Field label="Parol" error={errors.password?.message}>
              <PasswordInput {...register('password')} placeholder="Kamida 6 ta belgi" />
            </Field>
            <Field label="Parolni tasdiqlash" error={errors.confirm?.message}>
              <PasswordInput {...register('confirm')} placeholder="Parolni takrorlang" />
            </Field>
            <Button disabled={isSubmitting} className="mt-2 h-12 w-full text-base">
              {isSubmitting ? 'Saqlanmoqda...' : "Ro'yxatdan o'tish"}
            </Button>
          </form>
          <p className="mt-6 text-center text-sm text-[#8FA8C8]">
            Akkauntingiz bormi?{' '}
            <Link className="font-semibold text-[#00E5A0] hover:text-[#12A478] transition-colors" to="/login">Kirish</Link>
          </p>
        </div>
      </div>
    </div>
  );
}
