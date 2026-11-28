import { Controller, Get, Post, Body, UseGuards } from '@nestjs/common';
import { EditingService } from './editing.service';
import { JwtAuthGuard } from '../../auth/guards/jwt-auth.guard';

@UseGuards(JwtAuthGuard)
@Controller('editing')
export class EditingController {
  constructor(private readonly editingService: EditingService) {}

  @Get()
  findAll() {
    return this.editingService.findAll();
  }

  @Post()
  create(@Body() body: any) {
    return this.editingService.create(body);
  }
}
