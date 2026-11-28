import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Leave } from './entities/leave.entity';

@Injectable()
export class LeavesService {
  constructor(
    @InjectRepository(Leave)
    private readonly leaveRepository: Repository<Leave>,
  ) {}

  async findAll(): Promise<Leave[]> {
    return this.leaveRepository.find({ relations: { staff: true } });
  }

  async create(data: Partial<Leave>): Promise<Leave> {
    const record = this.leaveRepository.create(data);
    return this.leaveRepository.save(record);
  }
}
