import { isIntBetween, isOneOf, isText, Rules } from '../common/validate-body.js';
import { MENU_CATEGORIES } from './menus.data.js';

export const menuRules: Rules = {
  name: isText('name', 1, 120),
  shop: isText('shop', 1, 60),
  category: isOneOf('category', MENU_CATEGORIES),
  price: isIntBetween('price', 10, 500),
  spicyLevel: isIntBetween('spicyLevel', 0, 5),
};
