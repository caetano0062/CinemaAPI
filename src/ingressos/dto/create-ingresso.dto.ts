import { IsNumber, IsInt, IsNotEmpty, IsOptional } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateIngressoDto {
  @ApiProperty({ example: 30.00, description: 'Valor da inteira' })
  @IsNumber()
  @IsNotEmpty()
  valorInteira: number;

  @ApiProperty({ example: 15.00, description: 'Valor da meia-entrada' })
  @IsNumber()
  @IsNotEmpty()
  valorMeia: number;

  @ApiProperty({ example: 1, description: 'ID da Sessão vinculada' })
  @IsInt()
  @IsNotEmpty()
  sessaoId: number;

  @ApiProperty({ example: 1, description: 'ID do Pedido (opcional na criação)', required: false })
  @IsInt()
  @IsOptional()
  pedidoId?: number;
}