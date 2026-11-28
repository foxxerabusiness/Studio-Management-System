import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { PrintingJob } from './entities/printing-job.entity';
import { PrintingService } from './printing.service';
import { PrintingController } from './printing.controller';

@Module({
  imports: [TypeOrmModule.forFeature([PrintingJob])],
  controllers: [PrintingController],
  providers: [PrintingService],
  exports: [PrintingService],
})
export class PrintingModule {}
