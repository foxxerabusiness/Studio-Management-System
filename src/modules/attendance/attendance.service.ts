import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Attendance } from './entities/attendance.entity';

@Injectable()
export class AttendanceService {
  constructor(
    @InjectRepository(Attendance)
    private readonly attendanceRepository: Repository<Attendance>,
  ) {}

  async findAll(): Promise<Attendance[]> {
    return this.attendanceRepository.find({ relations: { staff: true } });
  }

  async create(data: Partial<Attendance>): Promise<Attendance> {
    const record = this.attendanceRepository.create(data);
    return this.attendanceRepository.save(record);
  }
}
