
import { Book, StoreLocation } from './types';

export const INITIAL_BOOKS: Book[] = [
  {
    id: '1',
    title: 'The Midnight Library',
    author: 'Matt Haig',
    category: 'Fiction',
    price: 18.99,
    stock: 12,
    coverImage: 'https://picsum.photos/seed/midnight/400/600',
    description: 'Between life and death there is a library, and within that library, the shelves go on forever.'
  },
  {
    id: '2',
    title: 'Atomic Habits',
    author: 'James Clear',
    category: 'Self-Help',
    price: 24.50,
    stock: 25,
    coverImage: 'https://picsum.photos/seed/habits/400/600',
    description: 'No matter your goals, Atomic Habits offers a proven framework for improving every day.'
  },
  {
    id: '3',
    title: 'Dune',
    author: 'Frank Herbert',
    category: 'Sci-Fi',
    price: 15.00,
    stock: 8,
    coverImage: 'https://picsum.photos/seed/dune/400/600',
    description: 'Set on the desert planet Arrakis, Dune is the story of the boy Paul Atreides.'
  },
  {
    id: '4',
    title: 'Sapiens',
    author: 'Yuval Noah Harari',
    category: 'History',
    price: 22.00,
    stock: 15,
    coverImage: 'https://picsum.photos/seed/history/400/600',
    description: 'A brief history of humankind.'
  },
  {
    id: '5',
    title: 'The Great Gatsby',
    author: 'F. Scott Fitzgerald',
    category: 'Fiction',
    price: 12.99,
    stock: 4,
    coverImage: 'https://picsum.photos/seed/gatsby/400/600',
    description: 'The story of the mysteriously wealthy Jay Gatsby and his love for the beautiful Daisy Buchanan.'
  },
  {
    id: '6',
    title: 'Project Hail Mary',
    author: 'Andy Weir',
    category: 'Sci-Fi',
    price: 19.99,
    stock: 10,
    coverImage: 'https://picsum.photos/seed/space/400/600',
    description: 'A lone astronaut must save the earth from disaster.'
  }
];

export const STORE_LOCATION: StoreLocation = {
  address: '123 Bibliophile Lane',
  city: 'Portland',
  state: 'OR',
  lat: 45.5152,
  lng: -122.6784,
  phone: '(503) 555-0123',
  email: 'hello@luminabooks.com'
};

export const CATEGORIES = ['All', 'Fiction', 'Non-Fiction', 'Sci-Fi', 'History', 'Self-Help'];
