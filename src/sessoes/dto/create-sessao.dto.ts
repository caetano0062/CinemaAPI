import { IsInt, IsDateString, IsNotEmpty, IsOptional } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateSessaoDto {
  @ApiProperty({ example: '2026-06-15T20:00:00Z', description: 'Horário da exibição' })
  @IsDateString()
  @IsNotEmpty()
  horarioExibicao: string;

  @ApiProperty({ example: 1, description: 'ID do Filme' })
  @IsInt()
  @IsNotEmpty()
  filmeId: number;

  @ApiProperty({ example: 1, description: 'ID da Sala' })
  @IsInt()
  @IsNotEmpty()
  salaId: number;

  @ApiProperty({ example: 1, description: 'ID do Cinema', required: false })
  @IsInt()
  @IsOptional()
  cinemaId?: number;
}