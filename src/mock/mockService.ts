import { format } from 'date-fns';
import { mockAppointments, mockCredentials, mockDoctors, mockUsers } from './data';
import type { Appointment, Diagnosis, Doctor, User } from '../types';
import { generateTicketId } from '../utils/generateTicketId';

const delay = (ms: number) => new Promise((res) => setTimeout(res, ms));
let users: User[] = [...mockUsers];
let doctors: Doctor[] = [...mockDoctors];
let appointments: Appointment[] = [...mockAppointments];
let ticketCounter = 4;

export const authService = {
  async login(email: string, password: string) {
    await delay(350);
    const cred = mockCredentials[email];
    if (!cred || cred.password !== password) throw new Error("Email yoki parol noto'g'ri");
    const user = users.find((u) => u.id === cred.userId)!;
    const doctorProfile = user.role === 'doctor' ? doctors.find((d) => d.userId === user.id) ?? null : null;
    return { user, doctorProfile, token: `mock-token-${user.id}` };
  },
  async register(data: { name: string; email: string; phone: string; password: string }) {
    await delay(450);
    if (users.some((u) => u.email === data.email)) throw new Error('Bu email ro‘yxatdan o‘tgan');
    const user: User = { id: `u${Date.now()}`, name: data.name, email: data.email, phone: data.phone, role: 'patient', createdAt: new Date().toISOString() };
    users.push(user);
    return { user, doctorProfile: null, token: `mock-token-${user.id}` };
  },
};

export const userService = {
  async getPatients() { await delay(250); return users.filter((u) => u.role === 'patient'); },
};

export const doctorService = {
  async getAll() { await delay(300); return doctors; },
  async getById(id: string) { await delay(250); return doctors.find((d) => d.id === id) ?? null; },
  async save(data: Doctor) {
    await delay(350);
    doctors = doctors.some((d) => d.id === data.id) ? doctors.map((d) => d.id === data.id ? data : d) : [...doctors, data];
    return data;
  },
  async remove(id: string) { await delay(300); doctors = doctors.filter((d) => d.id !== id); },
  async getAvailableSlots(doctorId: string, date: string): Promise<string[]> {
    await delay(300);
    const doctor = doctors.find((d) => d.id === doctorId);
    if (!doctor) return [];
    const sched = doctor.schedule.find((s) => s.dayOfWeek === new Date(`${date}T00:00:00`).getDay());
    if (!sched) return [];
    const [startH, startM] = sched.startTime.split(':').map(Number);
    const [endH, endM] = sched.endTime.split(':').map(Number);
    const slots: string[] = [];
    let current = startH * 60 + startM;
    const end = endH * 60 + endM;
    while (current + sched.slotDurationMinutes <= end) {
      const time = `${String(Math.floor(current / 60)).padStart(2, '0')}:${String(current % 60).padStart(2, '0')}`;
      if (!appointments.some((a) => a.doctorId === doctorId && a.date === date && a.time === time && a.status !== 'cancelled')) slots.push(time);
      current += sched.slotDurationMinutes;
    }
    return slots;
  },
};

export const appointmentService = {
  async getByPatient(patientId: string) { await delay(300); return appointments.filter((a) => a.patientId === patientId); },
  async getByDoctor(doctorId: string) { await delay(300); return appointments.filter((a) => a.doctorId === doctorId); },
  async getAll() { await delay(300); return appointments; },
  async getById(id: string) { await delay(250); return appointments.find((a) => a.id === id) ?? null; },
  async create(data: { patientId: string; patientName: string; patientPhone: string; doctorId: string; date: string; time: string; reason?: string; }) {
    await delay(450);
    const doctor = doctors.find((d) => d.id === data.doctorId)!;
    const newAppt: Appointment = { id: `a${Date.now()}`, ticketNumber: generateTicketId(ticketCounter++), patientId: data.patientId, patientName: data.patientName, patientPhone: data.patientPhone, doctorId: data.doctorId, doctorName: doctor.name, doctorSpecialty: doctor.specialty, roomNumber: doctor.roomNumber, date: data.date, time: data.time, status: 'pending', reason: data.reason, createdAt: new Date().toISOString() };
    appointments = [...appointments, newAppt];
    return newAppt;
  },
  async updateStatus(id: string, status: Appointment['status']) { await delay(250); appointments = appointments.map((a) => a.id === id ? { ...a, status } : a); return appointments.find((a) => a.id === id)!; },
  async addDiagnosis(appointmentId: string, diagnosis: Omit<Diagnosis, 'id' | 'createdAt'>) {
    await delay(450);
    const diag: Diagnosis = { ...diagnosis, id: `diag${Date.now()}`, createdAt: new Date().toISOString() };
    appointments = appointments.map((a) => a.id === appointmentId ? { ...a, status: 'completed', diagnosis: diag } : a);
    return appointments.find((a) => a.id === appointmentId)!;
  },
  async cancel(id: string) { await delay(250); appointments = appointments.map((a) => a.id === id ? { ...a, status: 'cancelled' } : a); },
};

export const statsService = {
  async dashboard() {
    await delay(250);
    const today = format(new Date(), 'yyyy-MM-dd');
    return {
      doctors: doctors.length,
      patients: users.filter((u) => u.role === 'patient').length,
      today: appointments.filter((a) => a.date === today).length,
      pending: appointments.filter((a) => a.status === 'pending').length,
    };
  },
};
