import { IsInt, IsNumber, IsNotEmpty } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreatePedidoDto {
  @ApiProperty({ example: 2, description: 'Quantidade de inteiras' })
  @IsInt()
  @IsNotEmpty()
  qtInteira: number;

  @ApiProperty({ example: 1, description: 'Quantidade de meias' })
  @IsInt()
  @IsNotEmpty()
  qtMeia: number;

  @ApiProperty({ example: 75.00, description: 'Valor total do pedido' })
  @IsNumber()
  @IsNotEmpty()
  valorTotal: number;
}