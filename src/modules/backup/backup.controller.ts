import { Controller, Get, Post, Body, Param, UseGuards } from '@nestjs/common';
import { BackupService } from './backup.service';
import { JwtAuthGuard } from '../../auth/guards/jwt-auth.guard';

@UseGuards(JwtAuthGuard)
@Controller('backup')
export class BackupController {
  constructor(private readonly backupService: BackupService) {}

  @Get()
  findAll() {
    return this.backupService.findAll();
  }

  @Get('event/:eventId')
  findByEvent(@Param('eventId') eventId: string) {
    return this.backupService.findByEvent(eventId);
  }

  @Post()
  create(@Body() body: any) {
    return this.backupService.create(body);
  }
}
