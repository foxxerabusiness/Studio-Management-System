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

@Entity('deliveries')
export class Delivery {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Index()
  @Column()
  eventId: string;

  @ManyToOne(() => Event, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'eventId' })
  event: Event;

  @Column({ default: 'DIGITAL_GALLERY' })
  deliveryType: string;

  @Column({ type: 'text', nullable: true })
  digitalGalleryUrl: string;

  @Column({ nullable: true })
  accessPasscode: string;

  @Column({ nullable: true })
  courierTrackingNumber: string;

  @Column({ nullable: true })
  otpCode: string;

  @Column({ default: false })
  isOtpVerified: boolean;

  @Column({ nullable: true })
  deliveredAt: Date;

  @Column({ nullable: true })
  receivedByName: string;

  @Column({ type: 'text', nullable: true })
  notes: string;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
