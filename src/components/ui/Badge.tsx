const cfg: Record<string, { bg: string; text: string; dot: string; label: string }> = {
  pending:   { bg: 'bg-amber-500/10',  text: 'text-amber-400',  dot: 'bg-amber-400',  label: 'Kutilmoqda' },
  confirmed: { bg: 'bg-emerald-500/10',text: 'text-emerald-400',dot: 'bg-emerald-400',label: 'Tasdiqlandi' },
  cancelled: { bg: 'bg-red-500/10',    text: 'text-red-400',    dot: 'bg-red-400',    label: 'Bekor qilindi' },
  completed: { bg: 'bg-sky-500/10',    text: 'text-sky-400',    dot: 'bg-sky-400',    label: 'Tugallandi' },
};

export default function Badge({ status }: { status: string }) {
  const c = cfg[status] ?? cfg.pending;
  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold ${c.bg} ${c.text}`}>
      <span className={`h-1.5 w-1.5 rounded-full ${c.dot}`} />
      {c.label}
    </span>
  );
}
