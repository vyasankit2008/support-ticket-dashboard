import { Body, Controller, Get, Param, Patch, Post } from '@nestjs/common';

import { TicketService } from './ticket.service';
import { CreateTicketDto } from './ticket.dto';

@Controller('tickets')
export class TicketController {
  constructor(private readonly ticketService: TicketService) {}

  @Get()
  getAll() {
    return this.ticketService.getAll();
  }

  @Post()
  create(@Body() dto: CreateTicketDto) {
    return this.ticketService.create(dto);
  }

  @Patch(':id/:status')
  updateStatus(@Param('id') id: string, @Param('status') status: string) {
    return this.ticketService.updateStatus(Number(id), status);
  }

  @Get('dashboard/stats')
  dashboard() {
    return this.ticketService.dashboard();
  }
}
