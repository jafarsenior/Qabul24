import { Eye, EyeOff } from 'lucide-react';
import { useState } from 'react';
import type { InputHTMLAttributes, TextareaHTMLAttributes } from 'react';

export function Field({ label, error, children }: { label: string; error?: string; children: React.ReactNode }) {
  return <label className="block text-left text-sm font-medium text-[#8FA8C8]">
    <span className="mb-1.5 block">{label}</span>
    <div>{children}</div>
    {error && <p className="mt-1.5 text-xs text-red-400">{error}</p>}
  </label>;
}

export default function Input({ className = '', ...props }: InputHTMLAttributes<HTMLInputElement>) {
  return <input className={`w-full rounded-xl border border-[rgba(255,255,255,0.08)] bg-[#0A0F1A] px-4 py-2.5 text-sm text-[#F0F6FF] outline-none transition-all duration-200 placeholder:text-[#3A5A7A] focus:border-[#00E5A0]/40 focus:ring-2 focus:ring-[#00E5A0]/10 focus:bg-[#0d1526] ${className}`} {...props} />;
}

export function PasswordInput(props: InputHTMLAttributes<HTMLInputElement>) {
  const [visible, setVisible] = useState(false);
  const Icon = visible ? EyeOff : Eye;

  return (
    <div className="relative">
      <input
        className="w-full rounded-xl border border-[rgba(255,255,255,0.08)] bg-[#0A0F1A] px-4 py-2.5 pr-11 text-sm text-[#F0F6FF] outline-none transition-all duration-200 placeholder:text-[#3A5A7A] focus:border-[#00E5A0]/40 focus:bg-[#0d1526] focus:ring-2 focus:ring-[#00E5A0]/10"
        {...props}
        type={visible ? 'text' : 'password'}
      />
      <button
        type="button"
        aria-label={visible ? 'Parolni yashirish' : "Parolni ko'rsatish"}
        className="absolute inset-y-0 right-0 flex w-11 items-center justify-center text-[#8FA8C8] transition-colors hover:text-[#F0F6FF]"
        onClick={() => setVisible((value) => !value)}
      >
        <Icon size={18} />
      </button>
    </div>
  );
}

export function Textarea(props: TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return <textarea className="w-full rounded-xl border border-[rgba(255,255,255,0.08)] bg-[#0A0F1A] px-4 py-2.5 text-sm text-[#F0F6FF] outline-none transition-all duration-200 placeholder:text-[#3A5A7A] focus:border-[#00E5A0]/40 focus:ring-2 focus:ring-[#00E5A0]/10 resize-none" {...props} />;
}
