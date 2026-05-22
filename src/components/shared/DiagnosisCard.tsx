import { FileText, Pill } from 'lucide-react';
import type { Appointment } from '../../types';
import { formatDate } from '../../utils/formatDate';

export default function DiagnosisCard({ appointment }: { appointment: Appointment }) {
  return (
    <div className="rounded-2xl border border-[rgba(255,255,255,0.07)] bg-[#0F1827] p-5 transition-all hover:border-[rgba(255,255,255,0.12)]">
      <div className="flex items-start justify-between gap-4">
        <div className="flex items-start gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-sky-500/10">
            <FileText size={18} className="text-sky-400" />
          </div>
          <div>
            <p className="font-semibold text-[#F0F6FF]">{appointment.doctorName}</p>
            <p className="mt-0.5 text-xs text-[#8FA8C8]">{formatDate(appointment.date)} · {appointment.time}</p>
          </div>
        </div>
        <span className="shrink-0 text-xs font-semibold text-[#00E5A0]">{appointment.ticketNumber}</span>
      </div>

      {appointment.diagnosis && (
        <div className="mt-4 space-y-2 rounded-xl bg-[#0A0F1A] p-4">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#8FA8C8]">Tashxis</p>
          <p className="text-sm text-[#F0F6FF]">{appointment.diagnosis.description}</p>
          {appointment.diagnosis.medications.length > 0 && (
            <div className="mt-3 flex items-start gap-2 border-t border-[rgba(255,255,255,0.05)] pt-3">
              <Pill size={14} className="mt-0.5 shrink-0 text-violet-400" />
              <p className="text-sm text-[#8FA8C8]">
                {appointment.diagnosis.medications.map((med) => `${med.name} ${med.dosage}, ${med.frequency}`).join('; ')}
              </p>
            </div>
          )}
          {appointment.diagnosis.recommendations && <p className="text-sm text-[#8FA8C8]">{appointment.diagnosis.recommendations}</p>}
        </div>
      )}
    </div>
  );
}
