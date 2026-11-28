import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { EditingJob } from './entities/editing-job.entity';
import { EditingService } from './editing.service';
import { EditingController } from './editing.controller';

@Module({
  imports: [TypeOrmModule.forFeature([EditingJob])],
  controllers: [EditingController],
  providers: [EditingService],
  exports: [EditingService],
})
export class EditingModule {}
