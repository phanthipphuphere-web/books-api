export const ROOMS = ['R301', 'R302', 'R401', 'R402'] as const;

export type Room = (typeof ROOMS)[number];

export type Booking = {
  id: number;
  room: Room;
  bookedBy: string;
  date: string; // YYYY-MM-DD
  startHour: number;
  hours: number;
};

export const bookings: Booking[] = [
  { id: 1, room: 'R301', bookedBy: 'Somchai Jaidee', date: '2026-12-14', startHour: 9, hours: 2 },
  { id: 2, room: 'R301', bookedBy: 'Malee Srisuk', date: '2026-12-14', startHour: 13, hours: 3 },
  { id: 3, room: 'R302', bookedBy: 'Anan Wongsa', date: '2026-12-14', startHour: 10, hours: 1 },
  { id: 4, room: 'R401', bookedBy: 'Somchai Jaidee', date: '2026-12-15', startHour: 8, hours: 4 },
  { id: 5, room: 'R402', bookedBy: 'Pranee Kaewdee', date: '2026-12-15', startHour: 14, hours: 2 },
  { id: 6, room: 'R302', bookedBy: 'Malee Srisuk', date: '2026-12-16', startHour: 9, hours: 1 },
  { id: 7, room: 'R301', bookedBy: 'Kittipong Chaiyo', date: '2026-12-16', startHour: 15, hours: 2 },
  { id: 8, room: 'R401', bookedBy: 'Anan Wongsa', date: '2026-12-17', startHour: 11, hours: 3 },
  { id: 9, room: 'R402', bookedBy: 'Wanida Thongma', date: '2026-12-17', startHour: 16, hours: 2 },
  { id: 10, room: 'R302', bookedBy: 'Pranee Kaewdee', date: '2026-12-18', startHour: 8, hours: 2 },
];
