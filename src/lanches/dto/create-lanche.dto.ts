import { IsString, IsNumber, IsNotEmpty } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateLancheDto {
  @ApiProperty({ example: 'Combo Pipoca Grande', description: 'Nome do lanche/combo' })
  @IsString()
  @IsNotEmpty()
  nome: string;

  @ApiProperty({ example: 'Pipoca grande + 2 refrigerantes', description: 'Descrição' })
  @IsString()
  @IsNotEmpty()
  descricao: string;

  @ApiProperty({ example: 45.50, description: 'Valor unitário' })
  @IsNumber()
  @IsNotEmpty()
  valorUnitario: number;
}