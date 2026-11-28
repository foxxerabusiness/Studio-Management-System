import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { SmartSelection } from './entities/smart-selection.entity';
import { SelectionService } from './selection.service';
import { SelectionController } from './selection.controller';

@Module({
  imports: [TypeOrmModule.forFeature([SmartSelection])],
  controllers: [SelectionController],
  providers: [SelectionService],
  exports: [SelectionService],
})
export class SelectionModule {}
