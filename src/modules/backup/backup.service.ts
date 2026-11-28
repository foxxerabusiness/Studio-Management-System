import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { BackupRecord } from './entities/backup-record.entity';

@Injectable()
export class BackupService {
  constructor(
    @InjectRepository(BackupRecord)
    private readonly backupRepository: Repository<BackupRecord>,
  ) {}

  async findAll(): Promise<BackupRecord[]> {
    return this.backupRepository.find({ relations: { event: true } });
  }

  async findByEvent(eventId: string): Promise<BackupRecord[]> {
    return this.backupRepository.find({ where: { eventId }, relations: { event: true } });
  }

  async create(record: Partial<BackupRecord>): Promise<BackupRecord> {
    const backup = this.backupRepository.create(record);
    return this.backupRepository.save(backup);
  }
}
