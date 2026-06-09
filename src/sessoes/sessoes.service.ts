import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateSessaoDto } from './dto/create-sessao.dto';
import { UpdateSessaoDto } from './dto/update-sessao.dto';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class SessoesService {
  constructor(private prisma: PrismaService) {}

  create(createSessaoDto: CreateSessaoDto) {
    return this.prisma.sessao.create({
      data: {
        ...createSessaoDto,
        horarioExibicao: new Date(createSessaoDto.horarioExibicao),
      },
    });
  }

  findAll() {
    return this.prisma.sessao.findMany({ include: { filme: true, sala: true } });
  }

  async findOne(id: number) {
    const sessao = await this.prisma.sessao.findUnique({
      where: { id },
      include: { filme: true, sala: true },
    });
    if (!sessao) throw new NotFoundException('Sessão não encontrada');
    return sessao;
  }

  update(id: number, updateSessaoDto: UpdateSessaoDto) {
    return this.prisma.sessao.update({ where: { id }, data: updateSessaoDto as any });
  }

  remove(id: number) {
    return this.prisma.sessao.delete({ where: { id } });
  }
}