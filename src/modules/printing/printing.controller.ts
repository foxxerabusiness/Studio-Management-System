import { Controller, Get, Post, Body, UseGuards } from '@nestjs/common';
import { PrintingService } from './printing.service';
import { JwtAuthGuard } from '../../auth/guards/jwt-auth.guard';

@UseGuards(JwtAuthGuard)
@Controller('printing')
export class PrintingController {
  constructor(private readonly printingService: PrintingService) {}

  @Get()
  findAll() {
    return this.printingService.findAll();
  }

  @Post()
  create(@Body() body: any) {
    return this.printingService.create(body);
  }
}
