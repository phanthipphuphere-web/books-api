export const MENU_CATEGORIES = ['rice', 'noodle', 'drink', 'dessert'] as const;

export type MenuCategory = (typeof MENU_CATEGORIES)[number];

export type Menu = {
  id: number;
  name: string;
  shop: string;
  category: MenuCategory;
  price: number;
  spicyLevel: number;
};

export const menus: Menu[] = [
  { id: 1, name: 'Pad Kra Pao Moo', shop: 'Jay Dang', category: 'rice', price: 50, spicyLevel: 4 },
  { id: 2, name: 'Khao Man Gai', shop: 'Hainan Corner', category: 'rice', price: 45, spicyLevel: 1 },
  { id: 3, name: 'Khao Pad Kung', shop: 'Jay Dang', category: 'rice', price: 60, spicyLevel: 0 },
  { id: 4, name: 'Kuay Teow Tom Yum', shop: 'Noodle Lung Chai', category: 'noodle', price: 50, spicyLevel: 3 },
  { id: 5, name: 'Khao Soi Gai', shop: 'Noodle Lung Chai', category: 'noodle', price: 55, spicyLevel: 2 },
  { id: 6, name: 'Pad Thai Kung Sod', shop: 'Pad Thai Mae Ying', category: 'noodle', price: 65, spicyLevel: 1 },
  { id: 7, name: 'Cha Yen', shop: 'Cha Cha Drink', category: 'drink', price: 30, spicyLevel: 0 },
  { id: 8, name: 'Nam Manao Pan', shop: 'Cha Cha Drink', category: 'drink', price: 25, spicyLevel: 0 },
  { id: 9, name: 'Khao Niao Mamuang', shop: 'Sweet Home', category: 'dessert', price: 70, spicyLevel: 0 },
  { id: 10, name: 'Bua Loy Nam Khing', shop: 'Sweet Home', category: 'dessert', price: 35, spicyLevel: 0 },
];
