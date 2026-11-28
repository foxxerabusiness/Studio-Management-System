import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { getDatabaseConfig } from './config/database.config';
import { UsersModule } from './users/users.module';
import { AuthModule } from './auth/auth.module';
import { RolesModule } from './modules/roles/roles.module';
import { StaffModule } from './modules/staff/staff.module';
import { AttendanceModule } from './modules/attendance/attendance.module';
import { LeavesModule } from './modules/leaves/leaves.module';
import { ClientsModule } from './modules/clients/clients.module';
import { PackagesModule } from './modules/packages/packages.module';
import { EventsModule } from './modules/events/events.module';
import { BackupModule } from './modules/backup/backup.module';
import { SelectionModule } from './modules/selection/selection.module';
import { EditingModule } from './modules/editing/editing.module';
import { AlbumModule } from './modules/album/album.module';
import { PrintingModule } from './modules/printing/printing.module';
import { DeliveryModule } from './modules/delivery/delivery.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: ['.env', '.env.example'],
    }),
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (configService: ConfigService) => getDatabaseConfig(configService),
    }),
    UsersModule,
    AuthModule,
    RolesModule,
    StaffModule,
    AttendanceModule,
    LeavesModule,
    ClientsModule,
    PackagesModule,
    EventsModule,
    BackupModule,
    SelectionModule,
    EditingModule,
    AlbumModule,
    PrintingModule,
    DeliveryModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
