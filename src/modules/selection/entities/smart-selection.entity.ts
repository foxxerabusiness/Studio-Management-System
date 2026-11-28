import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  ManyToOne,
  JoinColumn,
  Index,
} from 'typeorm';
import { Event } from '../../events/entities/event.entity';

@Entity('smart_selections')
export class SmartSelection {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Index()
  @Column()
  eventId: string;

  @ManyToOne(() => Event, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'eventId' })
  event: Event;

  @Column({ default: 0 })
  totalRawPhotos: number;

  @Column({ default: 100 })
  maxAllowedSelection: number;

  @Column({ default: 0 })
  selectedCount: number;

  @Column({ default: 'PENDING_UPLOAD' })
  status: string;

  @Column({ nullable: true })
  galleryPasscode: string;

  @Column({ nullable: true })
  expiresAt: Date;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
