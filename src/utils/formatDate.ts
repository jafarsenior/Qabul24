import { format, isValid, parseISO } from 'date-fns';

const months = ['Yanvar', 'Fevral', 'Mart', 'Aprel', 'May', 'Iyun', 'Iyul', 'Avgust', 'Sentabr', 'Oktabr', 'Noyabr', 'Dekabr'];

export function formatDate(value?: string) {
  if (!value) return '-';
  const date = value.includes('T') ? parseISO(value) : new Date(`${value}T00:00:00`);
  if (!isValid(date)) return value;
  return `${format(date, 'dd')}-${months[date.getMonth()]}, ${format(date, 'yyyy')}`;
}

export function formatDateTime(value?: string) {
  if (!value) return '-';
  const date = parseISO(value);
  if (!isValid(date)) return value;
  return `${formatDate(value)}, ${format(date, 'HH:mm')}`;
}

export function todayISO() {
  return format(new Date(), 'yyyy-MM-dd');
}
