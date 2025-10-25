// Fix: Create full content for AppContext.tsx for state management.
import React, { createContext, useReducer, useContext, ReactNode } from 'react';
import type { MenuItem, CartItem, Order, User, Deal } from '../types';
import { MENU_ITEMS } from '../constants';

interface AppState {
  menuItems: MenuItem[];
  cart: CartItem[];
  orders: Order[];
  deals: Deal[];
  user: User | null;
}

type AppAction =
  | { type: 'ADD_TO_CART'; payload: MenuItem }
  | { type: 'REMOVE_FROM_CART'; payload: string } // by item id
  | { type: 'UPDATE_QUANTITY'; payload: { id: string; quantity: number } }
  | { type: 'CLEAR_CART' }
  | { type: 'PLACE_ORDER'; payload: { orderType: 'dine-in' | 'take-out'; tableNumber?: string; roomNumber?: string } }
  | { type: 'UPDATE_ORDER_STATUS'; payload: { id: string; status: Order['status'] } }
  | { type: 'LOGIN_PORTAL'; payload: { email: string; } }
  | { type: 'LOGOUT' }
  | { type: 'ADD_DEAL'; payload: Omit<Deal, 'id'> }
  | { type: 'REMOVE_DEAL'; payload: { id: string } }
  | { type: 'ADD_MENU_ITEM', payload: Omit<MenuItem, 'id'> }
  | { type: 'REMOVE_MENU_ITEM', payload: { id: string } };

const initialState: AppState = {
  menuItems: MENU_ITEMS,
  cart: [],
  orders: [
    {
      id: `order-${Date.now() - 10000}`,
      orderType: 'dine-in',
      tableNumber: '5',
      items: [
        { ...MENU_ITEMS[0], quantity: 1 },
        { ...MENU_ITEMS[2], quantity: 2 },
      ],
      status: 'completed',
      createdAt: Date.now() - 10000,
      total: MENU_ITEMS[0].price + MENU_ITEMS[2].price * 2,
    },
    {
      id: `order-${Date.now() - 5000}`,
      orderType: 'dine-in',
      tableNumber: '2',
      items: [
        { ...MENU_ITEMS[1], quantity: 1 },
      ],
      status: 'preparing',
      createdAt: Date.now() - 5000,
      total: MENU_ITEMS[1].price,
    },
  ],
  deals: [
    { id: 'deal-1', title: 'Pasta Night', description: '20% off all pasta dishes on Wednesdays!'},
    { id: 'deal-2', title: 'Pizza Combo', description: 'Get a free drink with any large pizza.'},
  ],
  user: null,
};

const appReducer = (state: AppState, action: AppAction): AppState => {
  switch (action.type) {
    case 'ADD_TO_CART': {
      const existingItem = state.cart.find(item => item.id === action.payload.id);
      if (existingItem) {
        return {
          ...state,
          cart: state.cart.map(item =>
            item.id === action.payload.id ? { ...item, quantity: item.quantity + 1 } : item
          ),
        };
      }
      return {
        ...state,
        cart: [...state.cart, { ...action.payload, quantity: 1 }],
      };
    }
    case 'REMOVE_FROM_CART': {
      return {
        ...state,
        cart: state.cart.filter(item => item.id !== action.payload),
      };
    }
    case 'UPDATE_QUANTITY': {
        return {
            ...state,
            cart: state.cart.map(item =>
                item.id === action.payload.id ? { ...item, quantity: action.payload.quantity } : item
            ).filter(item => item.quantity > 0)
        };
    }
    case 'CLEAR_CART':
      return { ...state, cart: [] };
    case 'PLACE_ORDER': {
      if (state.cart.length === 0) return state;
      const newOrder: Order = {
        id: `order-${Date.now()}`,
        items: state.cart,
        status: 'pending',
        createdAt: Date.now(),
        total: state.cart.reduce((sum, item) => sum + item.price * item.quantity, 0),
        orderType: action.payload.orderType,
        tableNumber: action.payload.tableNumber,
        roomNumber: action.payload.roomNumber,
      };
      return {
        ...state,
        orders: [...state.orders, newOrder],
        cart: [],
      };
    }
    case 'UPDATE_ORDER_STATUS':
      return {
        ...state,
        orders: state.orders.map(order =>
          order.id === action.payload.id ? { ...order, status: action.payload.status } : order
        ),
      };
    case 'LOGIN_PORTAL':
        if (action.payload.email.toLowerCase() === 'admin@manna.com') {
            return { ...state, user: { email: 'admin@manna.com', name: 'Admin', role: 'admin' } };
        }
        if (action.payload.email.toLowerCase() === 'staff@manna.com') {
            return { ...state, user: { email: 'staff@manna.com', name: 'Staff', role: 'staff' } };
        }
        return state;
    case 'LOGOUT':
        return {
            ...state,
            user: null
        }
    case 'ADD_DEAL':
        const newDeal: Deal = { ...action.payload, id: `deal-${Date.now()}`};
        return {
            ...state,
            deals: [...state.deals, newDeal]
        };
    case 'REMOVE_DEAL':
        return {
            ...state,
            deals: state.deals.filter(deal => deal.id !== action.payload.id)
        };
    case 'ADD_MENU_ITEM':
        const newMenuItem: MenuItem = { ...action.payload, id: `menu-${Date.now()}`};
        return {
            ...state,
            menuItems: [...state.menuItems, newMenuItem]
        };
    case 'REMOVE_MENU_ITEM':
        return {
            ...state,
            menuItems: state.menuItems.filter(item => item.id !== action.payload.id)
        };
    default:
      return state;
  }
};

interface AppContextProps {
  state: AppState;
  dispatch: React.Dispatch<AppAction>;
}

const AppContext = createContext<AppContextProps | undefined>(undefined);

export const AppProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [state, dispatch] = useReducer(appReducer, initialState);

  return (
    <AppContext.Provider value={{ state, dispatch }}>
      {children}
    </AppContext.Provider>
  );
};

export const useAppContext = () => {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useAppContext must be used within an AppProvider');
  }
  return context;
};