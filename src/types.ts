export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  calories: number;
  category: 'burgers' | 'sides' | 'beverages' | 'desserts';
  image?: string;
  isSpicy?: boolean;
  isVeg?: boolean;
  isPopular?: boolean;
}

export type HungerLevel = 'snacky' | 'starving' | 'monster';

export interface HungerDeal {
  level: HungerLevel;
  title: string;
  description: string;
  items: string[];
  totalPrice: number;
  discountPrice: number;
  calories: number;
  image: string;
}

export interface BurgerIngredient {
  id: string;
  name: string;
  category: 'bun' | 'patty' | 'cheese' | 'topping' | 'sauce';
  price: number;
  calories: number;
  color: string; // Tailwinds bg color for visuals
  heightClass: string; // Height configuration for visuals
  zIndex: number;
}

export interface CartItem {
  id: string;
  name: string;
  price: number;
  quantity: number;
  image?: string;
  isCustom?: boolean;
  customDetails?: string[];
}
