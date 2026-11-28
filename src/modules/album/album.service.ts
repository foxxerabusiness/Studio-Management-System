import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Album } from './entities/album.entity';

@Injectable()
export class AlbumService {
  constructor(
    @InjectRepository(Album)
    private readonly albumRepository: Repository<Album>,
  ) {}

  async findAll(): Promise<Album[]> {
    return this.albumRepository.find({ relations: { event: true, designer: true } });
  }

  async create(data: Partial<Album>): Promise<Album> {
    const album = this.albumRepository.create(data);
    return this.albumRepository.save(album);
  }
}
