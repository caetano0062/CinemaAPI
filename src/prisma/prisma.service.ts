import 'dotenv/config'; // Garante que o NestJS vai ler o seu .env
import { Injectable, OnModuleInit } from '@nestjs/common';
import { PrismaClient } from '@prisma/client';
import { PrismaPg } from '@prisma/adapter-pg';
import { Pool } from 'pg';

@Injectable()
export class PrismaService extends PrismaClient implements OnModuleInit {
  constructor() {
    // 1. Pega a URL do banco do arquivo .env
    const connectionString = process.env.DATABASE_URL;
    
    if (!connectionString) {
      throw new Error('DATABASE_URL não está definida no arquivo .env');
    }

    // 2. Cria a conexão usando o adaptador do PostgreSQL
    const pool = new Pool({ connectionString });
    const adapter = new PrismaPg(pool);
    
    // 3. Passa essa conexão para o Prisma
    super({ adapter });
  }

  async onModuleInit() {
    await this.$connect();
  }
}