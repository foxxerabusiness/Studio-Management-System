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
import { Staff } from '../../staff/entities/staff.entity';

@Entity('editing_jobs')
export class EditingJob {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Index()
  @Column()
  eventId: string;

  @ManyToOne(() => Event, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'eventId' })
  event: Event;

  @Index()
  @Column({ nullable: true })
  assignedEditorId: string;

  @ManyToOne(() => Staff, { nullable: true, onDelete: 'SET NULL' })
  @JoinColumn({ name: 'assignedEditorId' })
  assignedEditor: Staff;

  @Column({ default: 0 })
  totalPhotos: number;

  @Column({ default: 0 })
  completedPhotos: number;

  @Column({ default: 'ASSIGNED' })
  status: string;

  @Column({ nullable: true })
  presetUsed: string;

  @Column({ type: 'date', nullable: true })
  targetDate: string;

  @Column({ type: 'text', nullable: true })
  notes: string;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
