import { Link } from 'react-router-dom';
import type { Appointment } from '../../types';
import { formatDate } from '../../utils/formatDate';
import Badge from '../ui/Badge';
import Button from '../ui/Button';

export default function AppointmentRow({ appointment, actions }: { appointment: Appointment; actions?: React.ReactNode }) {
  return (
    <tr className="border-b border-[rgba(255,255,255,0.04)] transition-colors hover:bg-[#162135]/50">
      <td className="px-6 py-4 text-sm font-semibold text-[#00E5A0]">{appointment.ticketNumber}</td>
      <td className="px-6 py-4 text-sm text-[#F0F6FF]">{appointment.patientName}</td>
      <td className="px-6 py-4 text-sm text-[#8FA8C8]">{appointment.doctorName}</td>
      <td className="px-6 py-4 text-sm text-[#8FA8C8]">{formatDate(appointment.date)} · {appointment.time}</td>
      <td className="px-6 py-4 text-sm"><Badge status={appointment.status} /></td>
      <td className="px-6 py-4 text-sm">
        {actions ?? (
          <Link to={`/patient/appointments/${appointment.id}/ticket`}>
            <Button variant="outline" className="h-8 px-3 text-xs">Talon</Button>
          </Link>
        )}
      </td>
    </tr>
  );
}
