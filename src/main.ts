import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';
import { SwaggerModule, DocumentBuilder } from '@nestjs/swagger';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // Ativa as validações de dados globalmente
  app.useGlobalPipes(new ValidationPipe({ whitelist: true }));

  // Configuração da documentação Swagger
  const config = new DocumentBuilder()
    .setTitle('API Sistema de Cinema')
    .setDescription('Documentação da API para gestão de cinemas, filmes e ingressos')
    .setVersion('1.0')
    .build();
    
  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api', app, document);

  await app.listen(3000);
  console.log(`🚀 Aplicação rodando em: http://localhost:3000/api`);
}
bootstrap();