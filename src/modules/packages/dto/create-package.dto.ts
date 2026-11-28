import { IsString, IsNotEmpty, IsNumber, IsOptional, IsArray, ValidateNested } from 'class-validator';
import { Type } from 'class-transformer';

export class PackageItemDto {
  @IsString()
  @IsNotEmpty()
  serviceName: string;

  @IsNumber()
  @IsOptional()
  quantity?: number;

  @IsString()
  @IsOptional()
  category?: string;
}

export class CreatePackageDto {
  @IsString()
  @IsNotEmpty()
  name: string;

  @IsNumber()
  price: number;

  @IsNumber()
  @IsOptional()
  singleSessionPrice?: number;

  @IsString()
  @IsOptional()
  description?: string;

  @IsString()
  @IsOptional()
  category?: string;

  @IsArray()
  @IsOptional()
  services?: string[];

  @IsArray()
  @IsOptional()
  deliverables?: string[];

  @IsArray()
  @IsOptional()
  complementary?: string[];

  @IsArray()
  @IsOptional()
  @ValidateNested({ each: true })
  @Type(() => PackageItemDto)
  packageServices?: PackageItemDto[];
}
