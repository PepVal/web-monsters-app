import { IsNotEmpty, IsString } from 'class-validator';

export class UserBootstrapDto {
  @IsString()
  @IsNotEmpty()
  timezone: string;

  @IsString()
  @IsNotEmpty()
  pet: string;
}
