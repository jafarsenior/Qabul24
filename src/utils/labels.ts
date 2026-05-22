import type { AppointmentStatus, Severity } from '../types';

export const statusLabel: Record<AppointmentStatus, string> = {
  pending: 'Kutilmoqda',
  confirmed: 'Tasdiqlangan',
  in_progress: 'Qabul jarayonida',
  completed: 'Bajarildi',
  cancelled: 'Bekor qilingan',
};

export const severityLabel: Record<Severity, string> = {
  mild: 'Engil',
  moderate: "O'rta",
  severe: "Og'ir",
};
