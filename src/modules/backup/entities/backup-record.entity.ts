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

@Entity('backup_records')
export class BackupRecord {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Index()
  @Column()
  eventId: string;

  @ManyToOne(() => Event, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'eventId' })
  event: Event;

  @Column({ default: 'LOCAL_NAS' })
  storageType: string;

  @Column({ nullable: true })
  sourceCardId: string;

  @Column({ default: 0 })
  fileCount: number;

  @Column('bigint', { default: 0 })
  totalSizeBytes: number;

  @Column({ nullable: true })
  checksumHash: string;

  @Column({ nullable: true })
  verifiedById: string;

  @Column({ default: 'PENDING' })
  backupStatus: string;

  @Column({ type: 'text', nullable: true })
  notes: string;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
