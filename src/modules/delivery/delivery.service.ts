import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Delivery } from './entities/delivery.entity';

@Injectable()
export class DeliveryService {
  constructor(
    @InjectRepository(Delivery)
    private readonly deliveryRepository: Repository<Delivery>,
  ) {}

  async findAll(): Promise<Delivery[]> {
    return this.deliveryRepository.find({ relations: { event: true } });
  }

  async findByEvent(eventId: string): Promise<Delivery | null> {
    return this.deliveryRepository.findOne({ where: { eventId }, relations: { event: true } });
  }

  async create(data: Partial<Delivery>): Promise<Delivery> {
    const record = this.deliveryRepository.create(data);
    return this.deliveryRepository.save(record);
  }
}
