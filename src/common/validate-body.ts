import { BadRequestException } from '@nestjs/common';

// กฎของแต่ละเขตข้อมูล: คืนข้อความผิดพลาด หรือ null เมื่อถูกต้อง
export type Rules = Record<string, (value: unknown) => string | null>;

export const isText = (field: string, min: number, max: number) => (v: unknown) =>
  typeof v === 'string' && v.trim().length >= min && v.length <= max
    ? null : `${field} ต้องเป็นข้อความความยาว ${min} ถึง ${max} อักขระ`;

export const isOneOf = (field: string, list: readonly string[]) => (v: unknown) =>
  typeof v === 'string' && list.includes(v)
    ? null : `${field} ต้องเป็นค่าใดค่าหนึ่งใน ${list.join(', ')}`;

export const isIntBetween = (field: string, min: number, max: number) => (v: unknown) =>
  Number.isInteger(v) && (v as number) >= min && (v as number) <= max
    ? null : `${field} ต้องเป็นจำนวนเต็มตั้งแต่ ${min} ถึง ${max}`;

function checkObject(body: unknown, rules: Rules): Record<string, unknown> {
  if (typeof body !== 'object' || body === null || Array.isArray(body)) {
    throw new BadRequestException('Body ต้องเป็นอ็อบเจกต์ JSON');
  }
  const unknownKeys = Object.keys(body).filter((k) => !(k in rules));
  if (unknownKeys.length > 0) {
    throw new BadRequestException(`ไม่รับเขตข้อมูล ${unknownKeys.join(', ')}`);
  }
  return body as Record<string, unknown>;
}

// POST ต้องส่งครบทุกเขตข้อมูล
export function validateCreate(body: unknown, rules: Rules): void {
  const obj = checkObject(body, rules);
  const errors: string[] = [];
  for (const [field, check] of Object.entries(rules)) {
    if (obj[field] === undefined) errors.push(`ต้องระบุ ${field}`);
    else {
      const e = check(obj[field]);
      if (e) errors.push(e);
    }
  }
  if (errors.length) throw new BadRequestException(errors);
}

// PATCH ส่งเฉพาะเขตข้อมูลที่ต้องการแก้ แต่ต้องมีอย่างน้อยหนึ่งเขตข้อมูล
export function validateUpdate(body: unknown, rules: Rules): void {
  const obj = checkObject(body, rules);
  const keys = Object.keys(obj);
  if (keys.length === 0) {
    throw new BadRequestException('ต้องส่งเขตข้อมูลที่ต้องการแก้อย่างน้อยหนึ่งเขตข้อมูล');
  }
  const errors = keys.map((k) => rules[k](obj[k])).filter((e): e is string => e !== null);
  if (errors.length) throw new BadRequestException(errors);
}
