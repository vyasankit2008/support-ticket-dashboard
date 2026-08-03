import { TicketPriority } from './ticket.interface';

export function suggestPriority(text: string): TicketPriority {
  const input = text.toLowerCase();

  if (
    input.includes('payment') ||
    input.includes('error') ||
    input.includes('login') ||
    input.includes('cannot') ||
    input.includes('crash') ||
    input.includes('urgent')
  ) {
    return 'High';
  }

  if (
    input.includes('slow') ||
    input.includes('delay') ||
    input.includes('warning')
  ) {
    return 'Medium';
  }

  return 'Low';
}
