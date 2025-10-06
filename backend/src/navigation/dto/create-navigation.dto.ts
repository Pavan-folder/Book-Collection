import { IsString, IsOptional } from 'class-validator';

export class CreateNavigationDto {
  @IsString()
  title: string;

  @IsString()
  slug: string;

  @IsOptional()
  @IsString()
  lastScrapedAt?: string;
}
