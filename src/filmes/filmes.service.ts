import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateFilmeDto } from './dto/create-filme.dto';
import { UpdateFilmeDto } from './dto/update-filme.dto';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class FilmesService {
  constructor(private prisma: PrismaService) {}

  create(createFilmeDto: CreateFilmeDto) {
    return this.prisma.filme.create({ 
      data: {
        ...createFilmeDto,
        dataInicioExibicao: new Date(createFilmeDto.dataInicioExibicao),
        dataFinalExibicao: new Date(createFilmeDto.dataFinalExibicao),
      } 
    });
  }

  findAll() {
    return this.prisma.filme.findMany();
  }

  async findOne(id: number) {
    const filme = await this.prisma.filme.findUnique({ where: { id } });
    if (!filme) throw new NotFoundException('Filme não encontrado');
    return filme;
  }

  update(id: number, updateFilmeDto: UpdateFilmeDto) {
    // Tratamento simples para ignorar conversão de datas na atualização por enquanto
    return this.prisma.filme.update({
      where: { id },
      data: updateFilmeDto as any, 
    });
  }

  remove(id: number) {
    return this.prisma.filme.delete({ where: { id } });
  }
}