
export interface Book {
  id: string;
  title: string;
  author: string;
  category: string;
  price: number;
  stock: number;
  coverImage: string;
  description: string;
}

export interface StoreLocation {
  address: string;
  city: string;
  state: string;
  lat: number;
  lng: number;
  phone: string;
  email: string;
}

export enum ViewMode {
  USER = 'USER',
  ADMIN = 'ADMIN'
}

export interface GroundingChunk {
  maps?: {
    uri: string;
    title: string;
  };
}
