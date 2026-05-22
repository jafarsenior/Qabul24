import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import Ticket from '../../components/ui/Ticket';
import Spinner from '../../components/ui/Spinner';
import { appointmentService } from '../../services/apiService';
import type { Appointment } from '../../types';

export default function PatientTicket() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [appt, setAppt] = useState<Appointment | null>(null);
  useEffect(() => { if (id) appointmentService.getById(id).then(setAppt); }, [id]);
  if (!appt) return <Spinner />;
  return <div className="py-8"><Ticket appointment={appt} onClose={() => navigate('/patient/appointments')} /></div>;
}
