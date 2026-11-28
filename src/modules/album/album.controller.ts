import { Controller, Get, Post, Body, UseGuards } from '@nestjs/common';
import { AlbumService } from './album.service';
import { JwtAuthGuard } from '../../auth/guards/jwt-auth.guard';

@UseGuards(JwtAuthGuard)
@Controller('albums')
export class AlbumController {
  constructor(private readonly albumService: AlbumService) {}

  @Get()
  findAll() {
    return this.albumService.findAll();
  }

  @Post()
  create(@Body() body: any) {
    return this.albumService.create(body);
  }
}
