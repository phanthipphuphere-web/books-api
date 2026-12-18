import { z } from 'zod';

export const EquipmentTypeSchema = z.enum([
  'camera',
  'laptop',
  'sensor',
  'projector',
]);

export const EquipmentStatusSchema = z.enum([
  'available',
  'borrowed',
  'repair',
]);

export const CreateEquipmentSchema = z
  .object({
    name: z.string().trim().min(1, 'ต้องระบุชื่ออุปกรณ์').max(120),
    type: EquipmentTypeSchema,
    status: EquipmentStatusSchema.default('available'),
    pricePerDay: z
      .number()
      .int('ราคาเช่าต่อวันต้องเป็นจำนวนเต็ม')
      .min(0, 'ราคาเช่าต่อวันต้องไม่ติดลบ')
      .max(5000, 'ราคาเช่าต่อวันต้องไม่เกิน 5000'),
    year: z
      .number()
      .int('ปีต้องเป็นจำนวนเต็ม')
      .min(2550, 'ปีต้องตั้งแต่ 2550 ขึ้นไป')
      .max(2569, 'ปีต้องไม่เกิน 2569'),
  })
  .refine(
    (data) => !(data.status === 'repair' && data.pricePerDay !== 0),
    {
      path: ['pricePerDay'],
      message: 'อุปกรณ์ที่อยู่ในสถานะ repair ต้องมี pricePerDay เป็น 0 เท่านั้น',
    },
  );

export const UpdateEquipmentSchema = z
  .object({
    name: z.string().trim().min(1, 'ต้องระบุชื่ออุปกรณ์').max(120).optional(),
    type: EquipmentTypeSchema.optional(),
    status: EquipmentStatusSchema.optional(),
    pricePerDay: z
      .number()
      .int('ราคาเช่าต่อวันต้องเป็นจำนวนเต็ม')
      .min(0, 'ราคาเช่าต่อวันต้องไม่ติดลบ')
      .max(5000, 'ราคาเช่าต่อวันต้องไม่เกิน 5000')
      .optional(),
    year: z
      .number()
      .int('ปีต้องเป็นจำนวนเต็ม')
      .min(2550, 'ปีต้องตั้งแต่ 2550 ขึ้นไป')
      .max(2569, 'ปีต้องไม่เกิน 2569')
      .optional(),
  })
  .strict()
  .refine((data) => Object.keys(data).length > 0, {
    message: 'ต้องระบุข้อมูลที่ต้องการแก้ไขอย่างน้อย 1 เขตข้อมูล',
  })
  .refine(
    (data) =>
      !(
        data.status === 'repair' &&
        data.pricePerDay !== undefined &&
        data.pricePerDay !== 0
      ),
    {
      path: ['pricePerDay'],
      message: 'อุปกรณ์ที่อยู่ในสถานะ repair ต้องมี pricePerDay เป็น 0 เท่านั้น',
    },
  );

export const QueryEquipmentsSchema = z.object({
  type: EquipmentTypeSchema.optional(),
  status: EquipmentStatusSchema.optional(),
  page: z.coerce
    .number()
    .int('page ต้องเป็นจำนวนเต็ม')
    .min(1, 'page ต้องเป็นจำนวนเต็มตั้งแต่ 1 ขึ้นไป')
    .default(1),
  limit: z.coerce
    .number()
    .int('limit ต้องเป็นจำนวนเต็ม')
    .min(1, 'limit ต้องเป็นจำนวนเต็มตั้งแต่ 1 ขึ้นไป')
    .max(50, 'limit ต้องไม่เกิน 50')
    .default(10),
});

export type CreateEquipmentDto = z.infer<typeof CreateEquipmentSchema>;
export type UpdateEquipmentDto = z.infer<typeof UpdateEquipmentSchema>;
export type QueryEquipmentsDto = z.infer<typeof QueryEquipmentsSchema>;
