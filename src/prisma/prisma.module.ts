import { Global, Module } from '@nestjs/common';
import { PrismaService } from './prisma.service';

@Global() // O @Global faz o Prisma ficar disponível para o projeto inteiro automaticamente
@Module({
  providers: [PrismaService],
  exports: [PrismaService],
})
export class PrismaModule {}