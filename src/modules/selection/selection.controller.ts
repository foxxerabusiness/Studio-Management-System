import { Controller, Get, Post, Body, Param, UseGuards } from '@nestjs/common';
import { SelectionService } from './selection.service';
import { JwtAuthGuard } from '../../auth/guards/jwt-auth.guard';

@UseGuards(JwtAuthGuard)
@Controller('selection')
export class SelectionController {
  constructor(private readonly selectionService: SelectionService) {}

  @Get()
  findAll() {
    return this.selectionService.findAll();
  }

  @Get('event/:eventId')
  findByEvent(@Param('eventId') eventId: string) {
    return this.selectionService.findByEvent(eventId);
  }

  @Post()
  create(@Body() body: any) {
    return this.selectionService.create(body);
  }
}
