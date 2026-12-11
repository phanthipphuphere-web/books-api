import {
  BadRequestException, Body, Controller, Delete, Get, HttpCode,
  Param, ParseIntPipe, Patch, Post, Query,
} from '@nestjs/common';
import { parsePagination } from '../common/pagination.js';
import { validateCreate, validateUpdate } from '../common/validate-body.js';
import { Room, ROOMS } from './bookings.data.js';
import { BookingsService } from './bookings.service.js';
import { bookingRules, DATE_ERROR, isValidDate } from './bookings.validation.js';
import { CreateBookingDto } from './dto/create-booking.dto.js';
import { UpdateBookingDto } from './dto/update-booking.dto.js';

@Controller({ path: 'bookings', version: '1' })
export class BookingsController {
  constructor(private readonly bookingsService: BookingsService) {}

  @Get()
  findAll(
    @Query('room') room?: string,
    @Query('date') date?: string,
    @Query('page') page = '1',
    @Query('limit') limit = '10',
  ) {
    if (room !== undefined && !(ROOMS as readonly string[]).includes(room)) {
      throw new BadRequestException(`room ต้องเป็นค่าใดค่าหนึ่งใน ${ROOMS.join(', ')}`);
    }
    if (date !== undefined && !isValidDate(date)) {
      throw new BadRequestException(DATE_ERROR);
    }
    const p = parsePagination(page, limit);
    return this.bookingsService.findAll(room as Room | undefined, date, p.page, p.limit);
  }

  @Get('search')
  search(@Query('q') q?: string) {
    if (!q || q.trim() === '') {
      throw new BadRequestException('ต้องระบุคำค้น q ใน Query String');
    }
    return { data: this.bookingsService.search(q) };
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.bookingsService.findOne(id);
  }

  @Post()
  create(@Body() dto: CreateBookingDto) {
    validateCreate(dto, bookingRules);
    return this.bookingsService.create(dto);
  }

  @Patch(':id')
  update(@Param('id', ParseIntPipe) id: number, @Body() dto: UpdateBookingDto) {
    validateUpdate(dto, bookingRules);
    return this.bookingsService.update(id, dto);
  }

  @Delete(':id')
  @HttpCode(204)
  remove(@Param('id', ParseIntPipe) id: number): void {
    this.bookingsService.remove(id);
  }
}
