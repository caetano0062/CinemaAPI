import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateLancheDto } from './dto/create-lanche.dto';
import { UpdateLancheDto } from './dto/update-lanche.dto';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class LanchesService {
  constructor(private prisma: PrismaService) {}

  create(createLancheDto: CreateLancheDto) {
    return this.prisma.lancheCombo.create({ data: createLancheDto });
  }

  findAll() {
    return this.prisma.lancheCombo.findMany();
  }

  async findOne(id: number) {
    const lanche = await this.prisma.lancheCombo.findUnique({ where: { id } });
    if (!lanche) throw new NotFoundException('Lanche não encontrado');
    return lanche;
  }

  update(id: number, updateLancheDto: UpdateLancheDto) {
    return this.prisma.lancheCombo.update({ where: { id }, data: updateLancheDto });
  }

  remove(id: number) {
    return this.prisma.lancheCombo.delete({ where: { id } });
  }
}