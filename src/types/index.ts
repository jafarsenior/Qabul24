export type Role = 'admin' | 'doctor' | 'patient';
export type AppointmentStatus = 'pending' | 'confirmed' | 'in_progress' | 'completed' | 'cancelled';
export type Severity = 'mild' | 'moderate' | 'severe';

export interface User { id: string; name: string; email: string; phone: string; role: Role; createdAt: string; }
export interface Doctor { id: string; userId: string; name: string; email: string; phone: string; specialty: string; department: string; experience: number; rating: number; photoUrl?: string; roomNumber: string; schedule: Schedule[]; }
export interface Schedule { dayOfWeek: number; startTime: string; endTime: string; slotDurationMinutes: 15 | 20 | 30; }
export interface TimeSlot { time: string; isBooked: boolean; }
export interface Appointment { id: string; ticketNumber: string; patientId: string; patientName: string; patientPhone: string; doctorId: string; doctorName: string; doctorSpecialty: string; roomNumber: string; date: string; time: string; status: AppointmentStatus; reason?: string; diagnosis?: Diagnosis; createdAt: string; }
export interface Diagnosis { id: string; appointmentId: string; patientId: string; doctorId: string; doctorName: string; icdCode: string; diseaseName: string; description: string; severity: Severity; medications: Medication[]; recommendations: string; nextVisitDate?: string; createdAt: string; }
export interface Medication { name: string; dosage: string; frequency: string; duration: string; }
export interface ContactMessage { id: string; name: string; email: string; message: string; createdAt: string; }
export interface AuthState { user: User | null; doctorProfile?: Doctor | null; token: string | null; isLoading: boolean; login: (email: string, password: string) => Promise<void>; register: (data: { name: string; email: string; phone: string; password: string }) => Promise<void>; logout: () => void; }
