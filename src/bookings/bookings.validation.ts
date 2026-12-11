import { isIntBetween, isOneOf, isText, Rules } from '../common/validate-body.js';
import { ROOMS } from './bookings.data.js';

// ตรวจรูปแบบ YYYY-MM-DD และต้องเป็นวันที่ที่มีอยู่จริง เช่น 2026-02-30 ไม่ผ่าน
export function isValidDate(v: unknown): boolean {
  if (typeof v !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(v)) return false;
  const d = new Date(`${v}T00:00:00Z`);
  return !Number.isNaN(d.getTime()) && d.toISOString().slice(0, 10) === v;
}

export const DATE_ERROR = 'date ต้องอยู่ในรูปแบบ YYYY-MM-DD และเป็นวันที่ที่มีอยู่จริง';

export const bookingRules: Rules = {
  room: isOneOf('room', ROOMS),
  bookedBy: isText('bookedBy', 1, 80),
  date: (v) => (isValidDate(v) ? null : DATE_ERROR),
  startHour: isIntBetween('startHour', 8, 18),
  hours: isIntBetween('hours', 1, 4),
};
