import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { LanchesService } from './lanches.service';
import { CreateLancheDto } from './dto/create-lanche.dto';
import { UpdateLancheDto } from './dto/update-lanche.dto';
import { ApiTags, ApiOperation } from '@nestjs/swagger';

@ApiTags('lanches')
@Controller('lanches')
export class LanchesController {
  constructor(private readonly lanchesService: LanchesService) {}

  @Post()
  @ApiOperation({ summary: 'Cadastrar um Lanche/Combo' })
  create(@Body() createLancheDto: CreateLancheDto) {
    return this.lanchesService.create(createLancheDto);
  }

  @Get()
  @ApiOperation({ summary: 'Listar opções da Bomboniere' })
  findAll() {
    return this.lanchesService.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Buscar Lanche por ID' })
  findOne(@Param('id') id: string) {
    return this.lanchesService.findOne(+id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Atualizar um Lanche' })
  update(@Param('id') id: string, @Body() updateLancheDto: UpdateLancheDto) {
    return this.lanchesService.update(+id, updateLancheDto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Remover um Lanche' })
  remove(@Param('id') id: string) {
    return this.lanchesService.remove(+id);
  }
}