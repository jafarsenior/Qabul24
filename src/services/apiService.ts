import axios from 'axios';
import type { Appointment, ContactMessage, Diagnosis, Doctor, User } from '../types';

type DoctorSavePayload = Doctor & { password?: string };

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL ?? 'http://localhost:4000/api',
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    const message = error.response?.data?.message ?? error.message ?? 'Server bilan boglanishda xatolik';
    return Promise.reject(new Error(message));
  },
);

export const authService = {
  async login(email: string, password: string) {
    const { data } = await api.post<{ user: User; doctorProfile: Doctor | null; token: string }>('/auth/login', { email, password });
    return data;
  },
  async register(payload: { name: string; email: string; phone: string; password: string }) {
    const { data } = await api.post<{ user: User; doctorProfile: null; token: string }>('/auth/register', payload);
    return data;
  },
};

export const userService = {
  async getPatients() {
    const { data } = await api.get<User[]>('/users/patients');
    return data;
  },
};

export const doctorService = {
  async getAll() {
    const { data } = await api.get<Doctor[]>('/doctors');
    return data;
  },
  async getById(id: string) {
    const { data } = await api.get<Doctor>(`/doctors/${id}`);
    return data;
  },
  async save(payload: DoctorSavePayload) {
    const { data } = await api.post<Doctor>('/doctors', payload);
    return data;
  },
  async update(id: string, payload: DoctorSavePayload) {
    const { data } = await api.put<Doctor>(`/doctors/${id}`, payload);
    return data;
  },
  async remove(id: string) {
    await api.delete(`/doctors/${id}`);
  },
  async getAvailableSlots(doctorId: string, date: string) {
    const { data } = await api.get<string[]>(`/doctors/${doctorId}/slots`, { params: { date } });
    return data;
  },
};

export const appointmentService = {
  async getByPatient(patientId: string) {
    const { data } = await api.get<Appointment[]>(`/appointments/patient/${patientId}`);
    return data;
  },
  async getByDoctor(doctorId: string) {
    const { data } = await api.get<Appointment[]>(`/appointments/doctor/${doctorId}`);
    return data;
  },
  async getAll() {
    const { data } = await api.get<Appointment[]>('/appointments');
    return data;
  },
  async getById(id: string) {
    const { data } = await api.get<Appointment>(`/appointments/${id}`);
    return data;
  },
  async create(payload: { patientId: string; patientName: string; patientPhone: string; doctorId: string; date: string; time: string; reason?: string }) {
    const { data } = await api.post<Appointment>('/appointments', payload);
    return data;
  },
  async updateStatus(id: string, status: Appointment['status']) {
    const { data } = await api.patch<Appointment>(`/appointments/${id}/status`, { status });
    return data;
  },
  async addDiagnosis(appointmentId: string, diagnosis: Omit<Diagnosis, 'id' | 'createdAt'>) {
    const { data } = await api.post<Appointment>(`/appointments/${appointmentId}/diagnosis`, diagnosis);
    return data;
  },
  async cancel(id: string) {
    await api.patch(`/appointments/${id}/cancel`);
  },
};

export const statsService = {
  async dashboard() {
    const { data } = await api.get<{ doctors: number; patients: number; today: number; pending: number }>('/stats/dashboard');
    return data;
  },
};

export const contactService = {
  async send(payload: { name: string; email: string; message: string }) {
    const { data } = await api.post<ContactMessage>('/contact-messages', payload);
    return data;
  },
  async getAll() {
    const { data } = await api.get<ContactMessage[]>('/contact-messages');
    return data;
  },
};
