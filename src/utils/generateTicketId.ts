export function generateTicketId(counter: number) {
  return `TKT-${new Date().getFullYear()}-${String(counter).padStart(4, '0')}`;
}
