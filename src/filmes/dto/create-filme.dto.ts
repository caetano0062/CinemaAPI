import { IsString, IsInt, IsDateString, IsNotEmpty } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateFilmeDto {
  @ApiProperty({ example: 'Vingadores', description: 'Título do filme' })
  @IsString()
  @IsNotEmpty()
  titulo: string;

  @ApiProperty({ example: 'Heróis salvam o mundo', description: 'Sinopse' })
  @IsString()
  sinopse: string;

  @ApiProperty({ example: '12 anos', description: 'Classificação indicativa' })
  @IsString()
  classificacao: string;

  @ApiProperty({ example: 120, description: 'Duração em minutos' })
  @IsInt()
  duracao: number;

  @ApiProperty({ example: 'Robert Downey Jr., Chris Evans', description: 'Elenco principal' })
  @IsString()
  elenco: string;

  @ApiProperty({ example: 'Ação', description: 'Gênero do filme' })
  @IsString()
  genero: string;

  @ApiProperty({ example: '2026-06-10T00:00:00Z', description: 'Data de Início da Exibição' })
  @IsDateString()
  dataInicioExibicao: string;

  @ApiProperty({ example: '2026-07-10T00:00:00Z', description: 'Data Final da Exibição' })
  @IsDateString()
  dataFinalExibicao: string;
}