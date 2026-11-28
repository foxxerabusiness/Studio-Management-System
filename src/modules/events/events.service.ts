import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Event } from './entities/event.entity';
import { EventStatusHistory } from './entities/event-status-history.entity';
import { CreateEventDto } from './dto/create-event.dto';

@Injectable()
export class EventsService {
  constructor(
    @InjectRepository(Event)
    private readonly eventRepository: Repository<Event>,
    @InjectRepository(EventStatusHistory)
    private readonly statusHistoryRepository: Repository<EventStatusHistory>,
  ) {}

  async findAll(): Promise<Event[]> {
    return this.eventRepository.find({
      relations: {
        client: true,
        package: true,
        eventServices: true,
        eventCrew: { staff: true },
        statusHistory: true,
      },
      order: { eventDate: 'DESC' },
    });
  }

  async findOne(id: string): Promise<Event> {
    const event = await this.eventRepository.findOne({
      where: { id },
      relations: {
        client: true,
        package: true,
        eventServices: true,
        eventCrew: { staff: true },
        statusHistory: true,
      },
    });
    if (!event) {
      throw new NotFoundException(`Event with ID "${id}" not found`);
    }
    return event;
  }

  async create(createEventDto: CreateEventDto): Promise<Event> {
    const count = await this.eventRepository.count();
    const eventCode = `EVT-2026-${String(count + 1).padStart(3, '0')}`;

    const event = this.eventRepository.create({
      ...createEventDto,
      eventCode,
      status: 'BOOKED',
    });

    const savedEvent = await this.eventRepository.save(event);

    const history = this.statusHistoryRepository.create({
      eventId: savedEvent.id,
      fromStatus: 'DRAFT',
      toStatus: 'BOOKED',
      remarks: 'Event created and booked.',
    });
    await this.statusHistoryRepository.save(history);

    return this.findOne(savedEvent.id);
  }

  async updateStatus(id: string, newStatus: string, remarks?: string): Promise<Event> {
    const event = await this.findOne(id);
    const oldStatus = event.status;

    event.status = newStatus;
    await this.eventRepository.save(event);

    const history = this.statusHistoryRepository.create({
      eventId: event.id,
      fromStatus: oldStatus,
      toStatus: newStatus,
      remarks: remarks || `Status transitioned to ${newStatus}`,
    });
    await this.statusHistoryRepository.save(history);

    return this.findOne(id);
  }

  async remove(id: string): Promise<void> {
    const event = await this.findOne(id);
    await this.eventRepository.remove(event);
  }
}
