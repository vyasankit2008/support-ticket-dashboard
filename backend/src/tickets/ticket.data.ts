import { Ticket } from './ticket.interface';

export const tickets: Ticket[] = [
  {
    id: 1,
    title: 'Login Issue',
    description: 'Cannot login after password reset',
    customer: 'John',
    status: 'Open',
    priority: 'High',
    createdAt: new Date(),
  },
  {
    id: 2,
    title: 'Payment Failed',
    description: 'Credit card declined',
    customer: 'Alice',
    status: 'In Progress',
    priority: 'Medium',
    createdAt: new Date(),
  },
];
