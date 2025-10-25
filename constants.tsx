// Fix: Create full content for constants.tsx to provide mock menu data.
import type { MenuItem } from './types';

export const MENU_ITEMS: MenuItem[] = [
  {
    id: '1',
    name: 'Margherita Pizza',
    description: 'Classic pizza with tomato, mozzarella, and basil.',
    price: 12.99,
    imageUrl: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?q=80&w=2070&auto=format&fit=crop',
    category: 'Pizzas',
  },
  {
    id: '2',
    name: 'Pepperoni Pizza',
    description: 'Pizza with tomato, mozzarella, and pepperoni.',
    price: 14.99,
    imageUrl: 'https://images.unsplash.com/photo-1534308983496-4fabb1a015ee?q=80&w=2076&auto=format&fit=crop',
    category: 'Pizzas',
  },
  {
    id: '3',
    name: 'Spaghetti Carbonara',
    description: 'Pasta with eggs, cheese, pancetta, and pepper.',
    price: 15.99,
    imageUrl: 'https://images.unsplash.com/photo-1608796837032-0f6d34241dec?q=80&w=2070&auto=format&fit=crop',
    category: 'Pastas',
  },
  {
    id: '4',
    name: 'Lasagna',
    description: 'Layers of pasta with meat sauce, béchamel, and cheese.',
    price: 16.99,
    imageUrl: 'https://images.unsplash.com/photo-1574894709920-31b29d1dc400?q=80&w=2070&auto=format&fit=crop',
    category: 'Pastas',
  },
  {
    id: '5',
    name: 'Caesar Salad',
    description: 'Romaine lettuce with Caesar dressing, croutons, and Parmesan.',
    price: 9.99,
    imageUrl: 'https://images.unsplash.com/photo-1550304943-4f24f54ddde9?q=80&w=2070&auto=format&fit=crop',
    category: 'Salads',
  },
  {
    id: '6',
    name: 'Tiramisu',
    description: 'Coffee-flavoured Italian dessert.',
    price: 7.99,
    imageUrl: 'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?q=80&w=2071&auto=format&fit=crop',
    category: 'Desserts',
  },
];
