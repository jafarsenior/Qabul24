import { zodResolver } from '@hookform/resolvers/zod';
import { ArrowLeft } from 'lucide-react';
import { useForm } from 'react-hook-form';
import toast from 'react-hot-toast';
import { Link, useNavigate } from 'react-router-dom';
import { z } from 'zod';
import Button from '../../components/ui/Button';
import Input, { Field, PasswordInput } from '../../components/ui/Input';
import { useAuth } from '../../context/AuthContext';

const schema = z.object({ email: z.email("Email noto'g'ri"), password: z.string().min(1, 'Parol kiriting') });
type Form = z.infer<typeof schema>;

export default function LoginPage() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<Form>({ resolver: zodResolver(schema) });
  const submit = async (data: Form) => {
    try { await login(data.email, data.password); toast.success('Tizimga kirdingiz'); navigate('/'); }
    catch (e) { toast.error(e instanceof Error ? e.message : 'Xatolik'); }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#0A0F1A] p-4">
      {/* Background effects */}
      <div className="pointer-events-none fixed inset-0">
        <div className="absolute top-0 left-1/3 h-96 w-96 rounded-full bg-[#0E7C5A] opacity-8 blur-[140px]" />
        <div className="absolute bottom-0 right-1/3 h-64 w-64 rounded-full bg-[#00E5A0] opacity-5 blur-[100px]" />
      </div>

      <div className="relative w-full max-w-md">
        <Link
          to="/"
          className="mb-6 inline-flex items-center gap-2 rounded-xl border border-[rgba(255,255,255,0.1)] bg-white/[0.03] px-4 py-2 text-sm font-semibold text-[#8FA8C8] transition-colors hover:border-[#00E5A0]/40 hover:bg-[#00E5A0]/5 hover:text-[#F0F6FF]"
        >
          <ArrowLeft size={16} />
          Bosh sahifa
        </Link>

        {/* Logo */}
        <div className="mb-8 text-center">
          <img src="/public/logo.png"/>
          <p className="mt-1.5 text-sm text-[#8FA8C8]">Tizimga kirish</p>
        </div>

        {/* Card */}
        <div className="rounded-2xl border border-[rgba(255,255,255,0.07)] bg-[#0F1827] p-8 shadow-[0_20px_60px_rgba(0,0,0,0.4)]">
          <div className="absolute -top-px left-1/4 right-1/4 h-px bg-gradient-to-r from-transparent via-[#00E5A0]/40 to-transparent" />
          <form onSubmit={handleSubmit(submit)} className="space-y-5">
            <Field label="Email" error={errors.email?.message}>
              <Input {...register('email')} placeholder="email@example.com" />
            </Field>
            <Field label="Parol" error={errors.password?.message}>
              <PasswordInput {...register('password')} placeholder="Parolingizni kiriting" />
            </Field>
            <Button disabled={isSubmitting} className="mt-2 h-12 w-full text-base">
              {isSubmitting ? 'Kirilmoqda...' : 'Kirish'}
            </Button>
          </form>

          <p className="mt-6 text-center text-sm text-[#8FA8C8]">
            Akkaunt yo'qmi?{' '}
            <Link className="font-semibold text-[#00E5A0] hover:text-[#12A478] transition-colors" to="/register">
              Ro'yxatdan o'tish
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
