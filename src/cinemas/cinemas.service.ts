import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateCinemaDto } from './dto/create-cinema.dto';
import { UpdateCinemaDto } from './dto/update-cinema.dto';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class CinemasService {
  constructor(private prisma: PrismaService) {}

  create(createCinemaDto: CreateCinemaDto) {
    return this.prisma.cinema.create({ data: createCinemaDto });
  }

  findAll() {
    // Inclui as salas e filmes atrelados a este cinema na busca
    return this.prisma.cinema.findMany({ include: { salas: true, filmes: true } });
  }

  async findOne(id: number) {
    const cinema = await this.prisma.cinema.findUnique({
      where: { id },
      include: { salas: true, filmes: true },
    });
    if (!cinema) throw new NotFoundException('Cinema não encontrado');
    return cinema;
  }

  update(id: number, updateCinemaDto: UpdateCinemaDto) {
    return this.prisma.cinema.update({ where: { id }, data: updateCinemaDto });
  }

  remove(id: number) {
    return this.prisma.cinema.delete({ where: { id } });
  }
}