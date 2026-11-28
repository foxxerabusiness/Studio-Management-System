import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { SmartSelection } from './entities/smart-selection.entity';

@Injectable()
export class SelectionService {
  constructor(
    @InjectRepository(SmartSelection)
    private readonly selectionRepository: Repository<SmartSelection>,
  ) {}

  async findAll(): Promise<SmartSelection[]> {
    return this.selectionRepository.find({ relations: { event: true } });
  }

  async findByEvent(eventId: string): Promise<SmartSelection | null> {
    return this.selectionRepository.findOne({ where: { eventId }, relations: { event: true } });
  }

  async create(data: Partial<SmartSelection>): Promise<SmartSelection> {
    const session = this.selectionRepository.create(data);
    return this.selectionRepository.save(session);
  }
}
