import { IsString, IsNotEmpty, IsUUID, IsOptional, IsNumber, IsDateString } from 'class-validator';

export class CreateEventDto {
  @IsString()
  @IsNotEmpty({ message: 'Event title is required' })
  title: string;

  @IsString()
  @IsOptional()
  eventType?: string;

  @IsDateString({}, { message: 'Shoot date must be ISO date string' })
  @IsNotEmpty()
  eventDate: string;

  @IsString()
  @IsOptional()
  startTime?: string;

  @IsString()
  @IsOptional()
  endTime?: string;

  @IsString()
  @IsOptional()
  venueName?: string;

  @IsString()
  @IsOptional()
  venueAddress?: string;

  @IsUUID('4', { message: 'clientId must be a valid UUID' })
  @IsNotEmpty()
  clientId: string;

  @IsUUID('4')
  @IsOptional()
  packageId?: string;

  @IsNumber()
  @IsOptional()
  totalAmount?: number;

  @IsNumber()
  @IsOptional()
  advancePaid?: number;
}
