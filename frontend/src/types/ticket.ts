export type TicketStatus = "Open" | "In Progress" | "Resolved";

export interface Ticket {
  id: number;
  title: string;
  description: string;
  status: TicketStatus;
  priority: string;
}
