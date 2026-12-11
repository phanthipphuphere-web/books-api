import { BadRequestException } from '@nestjs/common';

export const ALLOWED_TYPES = ['camera', 'laptop', 'sensor', 'projector'] as const;
export const ALLOWED_STATUSES = ['available', 'borrowed', 'repair'] as const;

export function assertEquipmentType(type: string) {
  if (!ALLOWED_TYPES.includes(type as (typeof ALLOWED_TYPES)[number])) {
    throw new BadRequestException(
      `type ต้องเป็นค่าใดค่าหนึ่งใน ${ALLOWED_TYPES.join(', ')}`,
    );
  }
}

export function assertEquipmentStatus(status: string) {
  if (!ALLOWED_STATUSES.includes(status as (typeof ALLOWED_STATUSES)[number])) {
    throw new BadRequestException(
      `status ต้องเป็นค่าใดค่าหนึ่งใน ${ALLOWED_STATUSES.join(', ')}`,
    );
  }
}

export function assertEquipmentName(name: unknown) {
  if (typeof name !== 'string' || name.trim().length < 1 || name.trim().length > 120) {
    throw new BadRequestException('name ต้องเป็นข้อความความยาว 1 ถึง 120 อักขระ');
  }
}

export function assertPricePerDay(pricePerDay: unknown) {
  if (typeof pricePerDay !== 'number' || !Number.isInteger(pricePerDay) || pricePerDay < 0 || pricePerDay > 5000) {
    throw new BadRequestException('pricePerDay ต้องเป็นจำนวนเต็มตั้งแต่ 0 ถึง 5000');
  }
}

export function assertYear(year: unknown) {
  if (typeof year !== 'number' || !Number.isInteger(year) || year < 2550 || year > 2569) {
    throw new BadRequestException('year ต้องเป็นจำนวนเต็มตั้งแต่ 2550 ถึง 2569');
  }
}

export function assertCreateEquipmentInput(body: Record<string, unknown>) {
  assertEquipmentName(body.name);

  if (typeof body.type !== 'string') {
    throw new BadRequestException(`type ต้องเป็นค่าใดค่าหนึ่งใน ${ALLOWED_TYPES.join(', ')}`);
  }
  assertEquipmentType(body.type);

  if (typeof body.status !== 'string') {
    throw new BadRequestException(`status ต้องเป็นค่าใดค่าหนึ่งใน ${ALLOWED_STATUSES.join(', ')}`);
  }
  assertEquipmentStatus(body.status);

  assertPricePerDay(body.pricePerDay);
  assertYear(body.year);
}

export function assertUpdateEquipmentInput(body: Record<string, unknown>) {
  if ('id' in body && body.id !== undefined) {
    throw new BadRequestException('ห้ามส่ง id มาใน Body');
  }
  if (body.name !== undefined) {
    assertEquipmentName(body.name);
  }
  if (body.type !== undefined) {
    if (typeof body.type !== 'string') {
      throw new BadRequestException(`type ต้องเป็นค่าใดค่าหนึ่งใน ${ALLOWED_TYPES.join(', ')}`);
    }
    assertEquipmentType(body.type);
  }
  if (body.status !== undefined) {
    if (typeof body.status !== 'string') {
      throw new BadRequestException(`status ต้องเป็นค่าใดค่าหนึ่งใน ${ALLOWED_STATUSES.join(', ')}`);
    }
    assertEquipmentStatus(body.status);
  }
  if (body.pricePerDay !== undefined) {
    assertPricePerDay(body.pricePerDay);
  }
  if (body.year !== undefined) {
    assertYear(body.year);
  }
}