import type { HTMLAttributes } from 'react';

export default function Card({ className = '', ...props }: HTMLAttributes<HTMLDivElement>) {
  return <div className={`rounded-2xl border border-[rgba(255,255,255,0.07)] bg-[#0F1827] p-6 shadow-[0_4px_24px_rgba(0,0,0,0.3)] backdrop-blur-sm ${className}`} {...props} />;
}

export function GlowCard({ className = '', ...props }: HTMLAttributes<HTMLDivElement>) {
  return <div className={`rounded-2xl border border-[rgba(0,229,160,0.15)] bg-[#0F1827] p-6 shadow-[0_4px_40px_rgba(0,229,160,0.08)] ${className}`} {...props} />;
}
