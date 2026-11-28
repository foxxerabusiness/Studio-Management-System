import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Staff } from './entities/staff.entity';

@Injectable()
export class StaffService {
  constructor(
    @InjectRepository(Staff)
    private readonly staffRepository: Repository<Staff>,
  ) {}

  async findAll(): Promise<Staff[]> {
    return this.staffRepository.find({ relations: { user: true } });
  }

  async findOne(id: string): Promise<Staff> {
    const staff = await this.staffRepository.findOne({ where: { id }, relations: { user: true } });
    if (!staff) {
      throw new NotFoundException(`Staff member with ID "${id}" not found`);
    }
    return staff;
  }

  async create(data: Partial<Staff>): Promise<Staff> {
    const staff = this.staffRepository.create(data);
    return this.staffRepository.save(staff);
  }
}
