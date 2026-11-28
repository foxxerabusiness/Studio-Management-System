import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { EditingJob } from './entities/editing-job.entity';

@Injectable()
export class EditingService {
  constructor(
    @InjectRepository(EditingJob)
    private readonly editingRepository: Repository<EditingJob>,
  ) {}

  async findAll(): Promise<EditingJob[]> {
    return this.editingRepository.find({ relations: { event: true, assignedEditor: true } });
  }

  async create(data: Partial<EditingJob>): Promise<EditingJob> {
    const job = this.editingRepository.create(data);
    return this.editingRepository.save(job);
  }
}
