export interface Booking {
  id: number;
  room: 'R301' | 'R302' | 'R401' | 'R402';
  bookedBy: string;
  date: string;
  startHour: number;
  hours: number;
}

export const bookings: Booking[] = [
  { id: 1, room: 'R301', bookedBy: 'สมชาย ใจดี', date: '2026-03-10', startHour: 9, hours: 2 },
  { id: 2, room: 'R301', bookedBy: 'สมหญิง รักเรียน', date: '2026-03-10', startHour: 13, hours: 3 },
  { id: 3, room: 'R302', bookedBy: 'วิชัย มั่นคง', date: '2026-03-11', startHour: 8, hours: 1 },
  { id: 4, room: 'R401', bookedBy: 'มาลี สุขสันต์', date: '2026-03-12', startHour: 10, hours: 4 },
  { id: 5, room: 'R402', bookedBy: 'ประสิทธิ์ ดีเลิศ', date: '2026-03-12', startHour: 15, hours: 2 },
];