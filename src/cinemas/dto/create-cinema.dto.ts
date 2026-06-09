import { IsString, IsNotEmpty } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateCinemaDto {
  @ApiProperty({ example: 'CineStar Multiplex', description: 'Nome do cinema' })
  @IsString()
  @IsNotEmpty()
  nome: string;

  @ApiProperty({ example: 'Shopping Central, Piso 3', description: 'Endereço completo' })
  @IsString()
  @IsNotEmpty()
  endereco: string;
}