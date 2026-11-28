import { Injectable, NotFoundException, OnModuleInit } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Package } from './entities/package.entity';
import { CreatePackageDto } from './dto/create-package.dto';

export const INITIAL_PACKAGES_SEED = [
  {
    name: 'Package : A',
    price: 49999,
    singleSessionPrice: 39999,
    description: 'Essential Traditional Photo & Video Coverage for Single / Full Events',
    category: 'wedding',
    services: [
      'Traditional Photography (Unlimited Portraits)',
      'Traditional Videography (Complete Event Coverage)',
    ],
    deliverables: [
      'Wedding Album (36*12/60pages)',
      'Traditional Video Full HD',
      'Frames {18*12 (1)}',
      'Pendrive',
      'Calendar',
    ],
    complementary: [],
  },
  {
    name: 'Package : B',
    price: 79999,
    singleSessionPrice: 69999,
    description: 'Complete Traditional Photo, Video & Candid Photography Coverage',
    category: 'wedding',
    services: [
      'Traditional Photography (Unlimited Portraits)',
      'Traditional Videography (Complete Event Coverage)',
      'Candid Photography (Complete Event Coverage)',
    ],
    deliverables: [
      'Wedding Album (36*12/80pages)',
      'Traditional Video Full HD',
      'Frames {18*12 (2)}',
      'Pendrive',
      'Calendar',
    ],
    complementary: [],
  },
  {
    name: 'Package : C',
    price: 124999,
    singleSessionPrice: 94999,
    description: 'Full Cinematic Experience with 4K Video, Candid Team & Complementaries',
    category: 'wedding',
    services: [
      'Traditional Photography (Unlimited Portraits)',
      'Traditional Videography (Complete Event Coverage)',
      'Candid Photography',
      'Candid Videography',
    ],
    deliverables: [
      'Wedding Album (36*12/120pages)',
      'Traditional Video 4K',
      'Cinematic candid video',
      'Retouch Photos (15 Photos)',
      'Reels (30sec)',
      'Frames (3)',
      'Pendrive',
      'Calendar',
    ],
    complementary: [
      'Pre/Post Wedding photoshoot',
      'Outdoor Photobook (A4)',
      'Instagram reel',
      'Calendar',
    ],
  },
  {
    name: 'Package : D',
    price: 154999,
    singleSessionPrice: 115999,
    description: 'Premium Wedding & Pre-Wedding Bundle with Aerial Drone Cinematics',
    category: 'wedding',
    services: [
      'Traditional Photography (Unlimited Portraits)',
      'Traditional Videography (Complete Event Coverage)',
      'Candid Photography',
      'Candid Videography',
      'Drone Aerial Cinematics',
    ],
    deliverables: [
      'Wedding Album 2x(36*12/120pages)',
      'Traditional Video 4K',
      'Cinematic candid teaser',
      'Cinematic candid video',
      'Retouch Photos (20 Photos)',
      'Reels (30sec)',
      'Frames (3)',
      'Mini Album (copy)',
      'Pendrive',
      'Calendar',
    ],
    complementary: [
      'Pre/Post Wedding photoshoot',
      'E-Invite',
      'Outdoor Photobook (A4)',
      'Instagram reels (2)',
      'Calendar',
    ],
  },
  {
    name: 'Package : E',
    price: 219999,
    singleSessionPrice: null,
    description: 'Royal Dual Team Photography & Documentary Cinema Coverage',
    category: 'wedding',
    services: [
      'Traditional Photography x2 (Unlimited Portraits)',
      'Traditional Videography x2 (Complete Event Coverage)',
      'Candid Photography',
      'Candid Videography X2',
      'Drone Aerial Cinematics',
    ],
    deliverables: [
      'Luxury Album x2 (36*12/120pages)',
      'Candid Album',
      'Traditional Video 4K',
      'Cinematic candid teaser',
      'Cinematic candid video (Documentary style)',
      'Retouch Photos (20 Photos)',
      'Reels (30sec)',
      'Frames (3)',
      'Mini Album (copy)',
      'Pendrive',
      'Calendar',
    ],
    complementary: [
      'Pre/Post Wedding photoshoot',
      'Save the date video',
      'Outdoor Photobook (A4)',
      'Instagram reels (2)',
      'Calendar',
    ],
  },
  {
    name: 'Package : Flim',
    price: 329999,
    singleSessionPrice: null,
    description: 'A Timeless Heirloom, True Cinema Production & Studio-Grade Sound Design',
    category: 'flim',
    services: [
      'Traditional Photography (Unlimited Portraits)',
      'Candid Photography x2',
      'Cinematographers x4',
      'Sound Engineer',
      'Drone Aerial Cinematics',
    ],
    deliverables: [
      'Full length wedding Flim 4K',
      'Luxury Album x2 (36*12/120pages)',
      'Coffee Table Book',
      'Retouch Photos (20 Photos)',
      'Reels (30sec)',
      'Frames (4)',
      'Mini Album (copy)',
      'Pendrive',
      'Calendar',
    ],
    complementary: [
      'Pre-wedding ritual (e.g. Muhurtha Kaal, viratham)',
      'Bride to be shoot',
      'Mehandi & Haldi',
      'Sangeeth & DJ Night',
      'Pre/Post wedding photoshoot',
    ],
  },
];

@Injectable()
export class PackagesService implements OnModuleInit {
  constructor(
    @InjectRepository(Package)
    private readonly packageRepository: Repository<Package>,
  ) {}

  async onModuleInit() {
    await this.seedInitialPackages();
  }

  async seedInitialPackages() {
    const existing = await this.packageRepository.find();
    const existingNames = existing.map((p) => p.name.trim());

    for (const item of INITIAL_PACKAGES_SEED) {
      const hasItem = existingNames.some((n) => n === item.name.trim());
      if (!hasItem) {
        const pkg = this.packageRepository.create(item);
        await this.packageRepository.save(pkg);
      }
    }
  }

  async findAll(): Promise<Package[]> {
    const list = await this.packageRepository.find({
      relations: { packageServices: true },
      order: { createdAt: 'ASC' },
    });

    if (list.length === 0) {
      await this.seedInitialPackages();
      return this.packageRepository.find({
        relations: { packageServices: true },
        order: { createdAt: 'ASC' },
      });
    }

    return list;
  }

  async findOne(id: string): Promise<Package> {
    const pkg = await this.packageRepository.findOne({
      where: { id },
      relations: { packageServices: true },
    });
    if (!pkg) {
      throw new NotFoundException(`Package with ID "${id}" not found`);
    }
    return pkg;
  }

  async create(createPackageDto: CreatePackageDto): Promise<Package> {
    const pkg = this.packageRepository.create(createPackageDto);
    return this.packageRepository.save(pkg);
  }

  async update(id: string, updatePackageDto: Partial<CreatePackageDto>): Promise<Package> {
    const pkg = await this.findOne(id);
    Object.assign(pkg, updatePackageDto);
    return this.packageRepository.save(pkg);
  }

  async remove(id: string): Promise<void> {
    const pkg = await this.findOne(id);
    await this.packageRepository.remove(pkg);
  }
}
