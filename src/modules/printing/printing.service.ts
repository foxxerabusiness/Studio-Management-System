import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { PrintingJob } from './entities/printing-job.entity';

@Injectable()
export class PrintingService {
  constructor(
    @InjectRepository(PrintingJob)
    private readonly printingRepository: Repository<PrintingJob>,
  ) {}

  async findAll(): Promise<PrintingJob[]> {
    return this.printingRepository.find({ relations: { event: true } });
  }

  async create(data: Partial<PrintingJob>): Promise<PrintingJob> {
    const job = this.printingRepository.create(data);
    return this.printingRepository.save(job);
  }
}
