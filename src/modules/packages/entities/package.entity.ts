import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  OneToMany,
} from 'typeorm';
import { PackageService } from './package-service.entity';

@Entity('packages')
export class Package {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  name: string;

  @Column('decimal', { precision: 12, scale: 2 })
  price: number;

  @Column('decimal', { precision: 12, scale: 2, nullable: true })
  singleSessionPrice: number;

  @Column({ type: 'text', nullable: true })
  description: string;

  @Column({ nullable: true })
  category: string;

  @Column({ type: 'simple-array', nullable: true })
  services: string[];

  @Column({ type: 'simple-array', nullable: true })
  deliverables: string[];

  @Column({ type: 'simple-array', nullable: true })
  complementary: string[];

  @Column({ default: true })
  isActive: boolean;

  @OneToMany(() => PackageService, (ps) => ps.package, { cascade: true })
  packageServices: PackageService[];

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
