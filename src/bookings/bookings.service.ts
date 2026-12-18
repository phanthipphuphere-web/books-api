import { Injectable, NotFoundException } from '@nestjs/common';
import { bookings, type Booking } from './bookings.data.js';
import type {
  CreateBookingDto,
  UpdateBookingDto,
} from './schemas/booking.schema.js';

@Injectable()
export class BookingsService {
  private items: Booking[] = [...bookings];
  private nextId = Math.max(...bookings.map((b) => b.id)) + 1;

  findAll(room: string | undefined, date: string | undefined, page: number, limit: number) {
    let result = this.items;
    if (room) result = result.filter((b) => b.room === room);
    if (date) result = result.filter((b) => b.date === date);

    const total = result.length;
    const start = (page - 1) * limit;

    return {
      data: result.slice(start, start + limit),
      meta: { total, page, limit, totalPages: Math.ceil(total / limit) },
    };
  }

  findOne(id: number): Booking {
    const booking = this.items.find((b) => b.id === id);
    if (!booking) throw new NotFoundException(`ไม่พบการจองรหัส ${id}`);
    return booking;
  }

  create(dto: CreateBookingDto): Booking {
    const booking: Booking = { id: this.nextId++, ...dto };
    this.items.push(booking);
    return booking;
  }

  update(id: number, dto: UpdateBookingDto): Booking {
    const booking = this.findOne(id);
    Object.assign(booking, dto);
    return booking;
  }

  remove(id: number): void {
    const booking = this.findOne(id);
    this.items = this.items.filter((b) => b.id !== booking.id);
  }
}