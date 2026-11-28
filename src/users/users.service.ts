import { Injectable, OnModuleInit, Logger } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import * as bcrypt from 'bcryptjs';
import { User } from './entities/user.entity';
import { UserRole } from './enums/role.enum';

@Injectable()
export class UsersService implements OnModuleInit {
  private readonly logger = new Logger(UsersService.name);

  private inMemoryUsers: User[] = [];

  constructor(
    @InjectRepository(User)
    private readonly userRepository: Repository<User>,
  ) {}

  async onModuleInit() {
    await this.seedUsers();
  }

  private async seedUsers() {
    const defaultUsers = [
      {
        id: '11111111-1111-1111-1111-111111111111',
        email: 'admin@leaf9studio.com',
        passwordRaw: 'Admin@123',
        fullName: 'Admin User',
        phone: '+91 98765 00001',
        role: UserRole.ADMIN,
      },
      {
        id: '22222222-2222-2222-2222-222222222222',
        email: 'manager@leaf9studio.com',
        passwordRaw: 'Manager@123',
        fullName: 'Studio Manager',
        phone: '+91 98765 00002',
        role: UserRole.MANAGER,
      },
      {
        id: '33333333-3333-3333-3333-333333333333',
        email: 'editor@leaf9studio.com',
        passwordRaw: 'Editor@123',
        fullName: 'Lead Editor',
        phone: '+91 98765 00003',
        role: UserRole.EDITOR,
      },
      {
        id: '44444444-4444-4444-4444-444444444444',
        email: 'staff@leaf9studio.com',
        passwordRaw: 'Staff@123',
        fullName: 'Photography Staff',
        phone: '+91 98765 00004',
        role: UserRole.STAFF,
      },
      {
        id: '55555555-5555-5555-5555-555555555555',
        email: 'vinoth@leaf9studio.com',
        passwordRaw: 'Vinoth@123',
        fullName: 'Vinoth',
        phone: '+91 98765 00005',
        role: UserRole.ADMIN,
      },
    ];

    for (const u of defaultUsers) {
      const hashedPassword = await bcrypt.hash(u.passwordRaw, 10);
      const userObj: User = {
        id: u.id,
        email: u.email,
        password: hashedPassword,
        fullName: u.fullName,
        phone: u.phone,
        role: u.role,
        roleId: null,
        roleEntity: null,
        isActive: true,
        createdAt: new Date(),
        updatedAt: new Date(),
      };

      this.inMemoryUsers.push(userObj);

      try {
        const existing = await this.userRepository.findOne({ where: { email: u.email } });
        if (!existing) {
          await this.userRepository.save(userObj);
          this.logger.log(`Seeded database user: ${u.email} (${u.role})`);
        }
      } catch (err) {
        // Fallback to in-memory store if DB is offline during local test
      }
    }
  }

  async findByEmail(email: string): Promise<User | null> {
    try {
      const user = await this.userRepository
        .createQueryBuilder('user')
        .addSelect('user.password')
        .where('user.email = :email', { email })
        .getOne();

      if (user) return user;
    } catch (err) {
      // Fallback to in-memory lookup
    }

    return this.inMemoryUsers.find((u) => u.email.toLowerCase() === email.toLowerCase()) || null;
  }

  async findById(id: string): Promise<User | null> {
    try {
      const user = await this.userRepository.findOne({ where: { id } });
      if (user) return user;
    } catch (err) {
      // Fallback to in-memory lookup
    }

    return this.inMemoryUsers.find((u) => u.id === id) || null;
  }

  async comparePassword(candidatePassword: string, hash: string): Promise<boolean> {
    return bcrypt.compare(candidatePassword, hash);
  }
}
