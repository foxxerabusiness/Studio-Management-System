import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Event } from './entities/event.entity';
import { EventServiceItem } from './entities/event-service-item.entity';
import { EventCrew } from './entities/event-crew.entity';
import { EventStatusHistory } from './entities/event-status-history.entity';
import { EventsService } from './events.service';
import { EventsController } from './events.controller';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      Event,
      EventServiceItem,
      EventCrew,
      EventStatusHistory,
    ]),
  ],
  controllers: [EventsController],
  providers: [EventsService],
  exports: [EventsService],
})
export class EventsModule {}
