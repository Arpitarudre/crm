import { Customer } from '../types/customer';

export const mockCustomers: Customer[] = [
  {
    id: '1',
    name: 'John Smith',
    email: 'john.smith@email.com',
    phone: '+1 (555) 123-4567',
    company: 'Tech Solutions Inc.',
    address: {
      street: '123 Main St',
      city: 'New York',
      state: 'NY',
      zipCode: '10001',
      country: 'USA'
    },
    createdAt: '2024-01-15',
    lastContact: '2024-07-25',
    status: 'active',
    notes: 'Great client, always pays on time. Interested in our premium services.',
    orders: [
      {
        id: 'o1',
        orderNumber: 'ORD-2024-001',
        date: '2024-07-20',
        amount: 2500.00,
        status: 'completed',
        items: ['Software License', 'Support Package']
      },
      {
        id: 'o2',
        orderNumber: 'ORD-2024-015',
        date: '2024-07-28',
        amount: 1200.00,
        status: 'processing',
        items: ['Consultation Services']
      }
    ]
  },
  {
    id: '2',
    name: 'Sarah Johnson',
    email: 'sarah.j@startup.io',
    phone: '+1 (555) 987-6543',
    company: 'StartupXYZ',
    address: {
      street: '456 Innovation Ave',
      city: 'San Francisco',
      state: 'CA',
      zipCode: '94105',
      country: 'USA'
    },
    createdAt: '2024-02-20',
    lastContact: '2024-07-29',
    status: 'active',
    notes: 'Fast-growing startup, potential for large orders. Needs flexible payment terms.',
    orders: [
      {
        id: 'o3',
        orderNumber: 'ORD-2024-032',
        date: '2024-07-15',
        amount: 850.00,
        status: 'completed',
        items: ['Basic Package']
      }
    ]
  },
  {
    id: '3',
    name: 'Michael Brown',
    email: 'mbrown@enterprise.com',
    phone: '+1 (555) 456-7890',
    company: 'Enterprise Corp',
    address: {
      street: '789 Business Blvd',
      city: 'Chicago',
      state: 'IL',
      zipCode: '60601',
      country: 'USA'
    },
    createdAt: '2024-03-10',
    lastContact: '2024-07-22',
    status: 'potential',
    notes: 'Large enterprise client, currently evaluating our services. High potential value.',
    orders: []
  },
  {
    id: '4',
    name: 'Emily Davis',
    email: 'emily.davis@creative.agency',
    phone: '+1 (555) 321-0987',
    company: 'Creative Agency Ltd',
    address: {
      street: '321 Design Street',
      city: 'Austin',
      state: 'TX',
      zipCode: '73301',
      country: 'USA'
    },
    createdAt: '2024-04-05',
    lastContact: '2024-07-26',
    status: 'active',
    notes: 'Creative agency, values quality over price. Regular monthly orders.',
    orders: [
      {
        id: 'o4',
        orderNumber: 'ORD-2024-045',
        date: '2024-07-01',
        amount: 1800.00,
        status: 'completed',
        items: ['Design Package', 'Monthly Subscription']
      },
      {
        id: 'o5',
        orderNumber: 'ORD-2024-062',
        date: '2024-07-29',
        amount: 950.00,
        status: 'pending',
        items: ['Additional Services']
      }
    ]
  }
];