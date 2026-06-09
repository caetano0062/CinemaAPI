import { IsInt, IsNotEmpty, IsObject } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateSalaDto {
  @ApiProperty({ example: 1, description: 'Número da sala' })
  @IsInt()
  @IsNotEmpty()
  numero: number;

  @ApiProperty({ example: 100, description: 'Capacidade total da sala' })
  @IsInt()
  @IsNotEmpty()
  capacidade: number;

  @ApiProperty({ example: { filas: 10, colunas: 10 }, description: 'Configuração das poltronas (JSON)' })
  @IsObject()
  @IsNotEmpty()
  poltronas: object;

  @ApiProperty({ example: 1, description: 'ID do Cinema ao qual esta sala pertence' })
  @IsInt()
  @IsNotEmpty()
  cinemaId: number;
}