import { create } from "zustand";

export interface DashboardOrder {
  id: string;
  orderNumber: string;
  status: string;
  paymentStatus: string;
  totalAmount: number;
  currency: string;
  createdAt: string;
}

interface OrderState {
  orders: DashboardOrder[];
  initialized: boolean;

  setOrders: (orders: DashboardOrder[]) => void;
  addOrder: (order: DashboardOrder) => void;
  updateOrder: (id: string, data: Partial<DashboardOrder>) => void;
  removeOrder: (id: string) => void;
  reset: () => void;
}

export const useOrderStore = create<OrderState>((set) => ({
  orders: [],
  initialized: false,

  setOrders: (orders) =>
    set({
      orders,
      initialized: true,
    }),

  addOrder: (order) =>
    set((state) => ({
      orders: [
        order,
        ...state.orders.filter((item) => item.id !== order.id),
      ].slice(0, 3),
    })),

  updateOrder: (id, data) =>
    set((state) => ({
      orders: state.orders.map((order) =>
        order.id === id ? { ...order, ...data } : order,
      ),
    })),

  removeOrder: (id) =>
    set((state) => ({
      orders: state.orders.filter((order) => order.id !== id),
    })),

  reset: () =>
    set({
      orders: [],
      initialized: false,
    }),
}));
