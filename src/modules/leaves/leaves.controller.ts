import { Controller, Get, Post, Body, UseGuards } from '@nestjs/common';
import { LeavesService } from './leaves.service';
import { JwtAuthGuard } from '../../auth/guards/jwt-auth.guard';

@UseGuards(JwtAuthGuard)
@Controller('leaves')
export class LeavesController {
  constructor(private readonly leavesService: LeavesService) {}

  @Get()
  findAll() {
    return this.leavesService.findAll();
  }

  @Post()
  create(@Body() body: any) {
    return this.leavesService.create(body);
  }
}
