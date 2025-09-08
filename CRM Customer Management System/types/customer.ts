export interface Customer {
  id: string;
  name: string;
  email: string;
  phone: string;
  company: string;
  address: {
    street: string;
    city: string;
    state: string;
    zipCode: string;
    country: string;
  };
  createdAt: string;
  lastContact: string;
  status: 'active' | 'inactive' | 'potential';
  orders: Order[];
  notes: string;
}

export interface Order {
  id: string;
  orderNumber: string;
  date: string;
  amount: number;
  status: 'pending' | 'processing' | 'completed' | 'cancelled';
  items: string[];
}