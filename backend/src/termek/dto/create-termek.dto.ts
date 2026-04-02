import { IsString, IsNumber, IsBoolean, Min, Max, isNotEmpty, IsNotEmpty } from 'class-validator';

export class CreateTermekDto {
  @IsString()
  @IsNotEmpty()
  nev: string;

  @IsNumber()
  @IsNotEmpty()
  ar: number;

  @IsNumber()
  @IsNotEmpty()
  raktarDarab: number;

  @IsString()
  @IsNotEmpty()
  szin: string;

  @IsNumber()
  @Min(0)
  @Max(10)
  ertekeles: number;

  @IsNumber()
  @IsNotEmpty()
  kiadasEv: number;

  @IsBoolean()
  @IsNotEmpty()
  publikalt: boolean;
}