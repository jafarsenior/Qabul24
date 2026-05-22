import { Printer, X } from 'lucide-react';
import type { Appointment } from '../../types';
import { formatDate } from '../../utils/formatDate';
import { statusLabel } from '../../utils/labels';
import Button from './Button';

export default function Ticket({ appointment, onClose }: { appointment: Appointment; onClose?: () => void }) {
  return <div className="mx-auto max-w-md">
    <div id="ticket" className="bg-white p-6 text-left font-mono shadow-sm ring-1 ring-gray-200">
      <div className="text-center"><h2 className="text-xl font-bold">Qabul24 Clinic</h2><p className="text-sm text-gray-600">Tibbiy qabul taloni</p></div>
      <div className="my-4 border-t border-dashed border-gray-300" />
      <Info label="Talon raqami" value={appointment.ticketNumber} strong />
      <Info label="Sana" value={formatDate(appointment.date)} />
      <Info label="Vaqt" value={appointment.time} />
      <Sep />
      <Info label="BEMOR" value={appointment.patientName} strong />
      <Info label="Tel" value={appointment.patientPhone} />
      <Sep />
      <Info label="SHIFOKOR" value={appointment.doctorName} strong />
      <Info label="Mutaxassislik" value={appointment.doctorSpecialty} />
      <Info label="Xona" value={`№ ${appointment.roomNumber}`} strong />
      <Sep />
      <Info label="Sabab" value={appointment.reason || '-'} />
      <Info label="Holat" value={statusLabel[appointment.status]} />
      <Sep />
      <p className="text-center text-sm font-semibold">Qabuldan 15 daqiqa oldin keling!</p>
      <p className="mt-1 text-center text-xs text-gray-600">Ma'lumot: +998 71 000 00 00</p>
    </div>
    <div className="no-print mt-4 flex justify-center gap-2">
      <Button onClick={() => window.print()}><Printer size={16} />Chop etish</Button>
      {onClose && <Button variant="outline" onClick={onClose}><X size={16} />Yopish</Button>}
    </div>
  </div>;
}

function Info({ label, value, strong }: { label: string; value: string; strong?: boolean }) {
  return <div className="grid grid-cols-[120px_1fr] gap-2 py-1 text-sm"><span className="text-gray-500">{label}:</span><span className={strong ? 'font-bold' : ''}>{value}</span></div>;
}
function Sep() { return <div className="my-3 border-t border-dashed border-gray-300" />; }
