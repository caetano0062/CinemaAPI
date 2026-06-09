import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateSalaDto } from './dto/create-sala.dto';
import { UpdateSalaDto } from './dto/update-sala.dto';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class SalasService {
  constructor(private prisma: PrismaService) {}

  create(createSalaDto: CreateSalaDto) {
    return this.prisma.sala.create({
      data: createSalaDto,
    });
  }

  findAll() {
    return this.prisma.sala.findMany({
      include: { cinema: true }, // Inclui os dados do cinema relacionado
    });
  }

  async findOne(id: number) {
    const sala = await this.prisma.sala.findUnique({
      where: { id },
      include: { cinema: true },
    });
    if (!sala) throw new NotFoundException('Sala não encontrada');
    return sala;
  }

  update(id: number, updateSalaDto: UpdateSalaDto) {
    return this.prisma.sala.update({
      where: { id },
      data: updateSalaDto,
    });
  }

  remove(id: number) {
    return this.prisma.sala.delete({
      where: { id },
    });
  }
}