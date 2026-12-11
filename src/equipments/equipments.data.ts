export const EQUIPMENT_TYPES = ['camera', 'laptop', 'sensor', 'projector'] as const;
export const EQUIPMENT_STATUSES = ['available', 'borrowed', 'repair'] as const;

export type EquipmentType = (typeof EQUIPMENT_TYPES)[number];
export type EquipmentStatus = (typeof EQUIPMENT_STATUSES)[number];

export type Equipment = {
  id: number;
  name: string;
  type: EquipmentType;
  status: EquipmentStatus;
  pricePerDay: number;
  year: number;
};

export const equipments: Equipment[] = [
  { id: 1, name: 'Canon EOS R50', type: 'camera', status: 'available', pricePerDay: 500, year: 2566 },
  { id: 2, name: 'Sony Alpha A6400', type: 'camera', status: 'borrowed', pricePerDay: 450, year: 2564 },
  { id: 3, name: 'MacBook Air M2', type: 'laptop', status: 'available', pricePerDay: 300, year: 2566 },
  { id: 4, name: 'Dell Latitude 5440', type: 'laptop', status: 'repair', pricePerDay: 250, year: 2565 },
  { id: 5, name: 'Lenovo ThinkPad E14', type: 'laptop', status: 'borrowed', pricePerDay: 200, year: 2563 },
  { id: 6, name: 'DHT22 Temperature Sensor', type: 'sensor', status: 'available', pricePerDay: 20, year: 2562 },
  { id: 7, name: 'HC-SR04 Ultrasonic Sensor', type: 'sensor', status: 'available', pricePerDay: 10, year: 2561 },
  { id: 8, name: 'MQ-135 Gas Sensor', type: 'sensor', status: 'repair', pricePerDay: 15, year: 2560 },
  { id: 9, name: 'Epson EB-X51 Projector', type: 'projector', status: 'available', pricePerDay: 400, year: 2564 },
  { id: 10, name: 'BenQ MW560 Projector', type: 'projector', status: 'borrowed', pricePerDay: 350, year: 2567 },
];
