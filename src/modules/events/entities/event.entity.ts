import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  ManyToOne,
  OneToMany,
  OneToOne,
  JoinColumn,
  Index,
} from 'typeorm';
import { Client } from '../../clients/entities/client.entity';
import { Package } from '../../packages/entities/package.entity';
import { EventServiceItem } from './event-service-item.entity';
import { EventCrew } from './event-crew.entity';
import { EventStatusHistory } from './event-status-history.entity';

@Entity('events')
export class Event {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Index({ unique: true })
  @Column({ unique: true })
  eventCode: string;

  @Column()
  title: string;

  @Column({ default: 'WEDDING' })
  eventType: string;

  @Index()
  @Column({ type: 'date' })
  eventDate: string;

  @Column({ type: 'time', nullable: true })
  startTime: string;

  @Column({ type: 'time', nullable: true })
  endTime: string;

  @Column({ nullable: true })
  venueName: string;

  @Column({ type: 'text', nullable: true })
  venueAddress: string;

  @Index()
  @Column()
  clientId: string;

  @ManyToOne(() => Client, (client) => client.events, { onDelete: 'RESTRICT' })
  @JoinColumn({ name: 'clientId' })
  client: Client;

  @Column({ nullable: true })
  packageId: string;

  @ManyToOne(() => Package, { nullable: true, onDelete: 'SET NULL' })
  @JoinColumn({ name: 'packageId' })
  package: Package;

  @Index()
  @Column({ default: 'BOOKED' })
  status: string;

  @Column('decimal', { precision: 12, scale: 2, default: 0 })
  totalAmount: number;

  @Column('decimal', { precision: 12, scale: 2, default: 0 })
  advancePaid: number;

  @OneToMany(() => EventServiceItem, (es) => es.event, { cascade: true })
  eventServices: EventServiceItem[];

  @OneToMany(() => EventCrew, (ec) => ec.event, { cascade: true })
  eventCrew: EventCrew[];

  @OneToMany(() => EventStatusHistory, (esh) => esh.event, { cascade: true })
  statusHistory: EventStatusHistory[];

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
