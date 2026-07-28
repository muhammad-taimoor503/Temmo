export type WatchCollection = 'automatic' | 'chronograph' | 'limited-edition';

export interface DialColor {
  name: string;
  value: string;
}

export interface WatchSpec {
  caliber: string;
  waterResistance: string;
  crystal: string;
  powerReserve: string;
  frequency: string;
  caseDiameter: string;
  caseMaterial: string;
  movement: string;
}

export interface Product {
  id: string;
  name: string;
  collection: WatchCollection;
  price: number;
  image: string;
  badge?: string;
  rating: number;
  reviewCount: number;
  description: string;
  designNotes: string[];
  specs: WatchSpec;
  dialColors: DialColor[];
  strapOptions: WatchStrap[];
  caseMaterial: string;
}

export type WatchStrap = 'leather' | 'steel' | 'rubber';

export interface CartItem {
  product: Product;
  quantity: number;
  selectedDial?: string;
  selectedStrap?: WatchStrap;
}

export interface Review {
  id: string;
  author: string;
  avatar: string;
  rating: number;
  text: string;
  product: string;
  date: string;
}
