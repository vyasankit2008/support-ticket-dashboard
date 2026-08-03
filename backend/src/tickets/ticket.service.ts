import { Injectable } from '@nestjs/common';
import { CreateTicketDto } from './ticket.dto';
import { tickets } from './ticket.data';
import { Ticket } from './ticket.interface';
import { suggestPriority } from './priority.helper';

@Injectable()
export class TicketService {
  getAll(): Ticket[] {
    return tickets;
  }

  create(dto: CreateTicketDto): Ticket {
    const priority = suggestPriority(dto.title + ' ' + dto.description);

    const ticket: Ticket = {
      id: tickets.length + 1,
      title: dto.title,
      description: dto.description,
      customer: dto.customer,
      status: 'Open',
      priority,
      createdAt: new Date(),
    };

    tickets.push(ticket);

    return ticket;
  }

  updateStatus(id: number, status: string): Ticket | string {
    const ticket = tickets.find((t) => t.id === id);

    if (!ticket) {
      return 'Ticket not found';
    }

    ticket.status = status as any;

    return ticket;
  }

  dashboard() {
    return {
      total: tickets.length,

      open: tickets.filter((t) => t.status === 'Open').length,

      progress: tickets.filter((t) => t.status === 'In Progress').length,

      closed: tickets.filter((t) => t.status === 'Closed').length,

      highPriority: tickets.filter((t) => t.priority === 'High').length,
    };
  }
}
