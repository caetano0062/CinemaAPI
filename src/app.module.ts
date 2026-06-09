import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { PrismaModule } from './prisma/prisma.module';
import { FilmesModule } from './filmes/filmes.module';
import { SalasModule } from './salas/salas.module';
import { CinemasModule } from './cinemas/cinemas.module';
import { SessoesModule } from './sessoes/sessoes.module';
import { LanchesModule } from './lanches/lanches.module';
import { IngressosModule } from './ingressos/ingressos.module';
import { PedidosModule } from './pedidos/pedidos.module';

@Module({
  imports: [PrismaModule, FilmesModule, SalasModule, CinemasModule, SessoesModule, LanchesModule, IngressosModule, PedidosModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
