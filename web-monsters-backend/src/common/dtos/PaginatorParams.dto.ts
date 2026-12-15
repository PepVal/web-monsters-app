import {
  IsBoolean,
  IsOptional,
  IsPositive,
  IsString,
  Min,
} from 'class-validator';

export class PaginationParamsDto {
  @IsOptional()
  @Min(1)
  readonly page?: number;

  @IsOptional()
  @IsPositive()
  readonly limit?: number;

  @IsOptional()
  @IsString()
  readonly search?: string;

  @IsOptional()
  @IsBoolean()
  readonly withDeletes?: boolean;
}

export class PaginationCursorParamsDto {
  @IsOptional()
  readonly cursor?: number;

  @IsOptional()
  @IsPositive()
  readonly limit?: number;

  @IsOptional()
  @IsString()
  readonly search?: string;

  @IsOptional()
  @IsBoolean()
  readonly withDeletes?: boolean;
}
