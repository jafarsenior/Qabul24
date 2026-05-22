import type { ButtonHTMLAttributes } from 'react';

const variants = {
  primary: 'bg-gradient-to-r from-[#0E7C5A] to-[#12A478] text-white hover:from-[#0d6e50] hover:to-[#0E8A65] shadow-[0_0_20px_rgba(0,229,160,0.2)] hover:shadow-[0_0_30px_rgba(0,229,160,0.35)]',
  outline: 'border border-[rgba(255,255,255,0.12)] text-[#00E5A0] hover:border-[#00E5A0]/40 hover:bg-[#00E5A0]/5 backdrop-blur',
  danger: 'bg-gradient-to-r from-red-600 to-red-500 text-white hover:from-red-700 hover:to-red-600 shadow-[0_0_20px_rgba(239,68,68,0.2)]',
  ghost: 'text-[#8FA8C8] hover:text-[#F0F6FF] hover:bg-white/5',
};

export default function Button({ className = '', variant = 'primary', ...props }: ButtonHTMLAttributes<HTMLButtonElement> & { variant?: keyof typeof variants }) {
  return <button className={`inline-flex items-center justify-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold transition-all duration-200 disabled:cursor-not-allowed disabled:opacity-50 ${variants[variant]} ${className}`} {...props} />;
}
