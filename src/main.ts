import { NestFactory } from '@nestjs/core'
import { AppModule } from '@/app.module'
import { ValidationPipe } from '@nestjs/common'
import helmet from 'helmet'
import * as compression from 'compression'
import { config } from 'dotenv'
import { SwaggerModule, DocumentBuilder } from '@nestjs/swagger';

config()

async function bootstrap() {
  const app = await NestFactory.create(AppModule, { cors: true })

  const configBuilder = new DocumentBuilder()
    .setTitle('Test backend API')
    .setDescription('Tthis api for test backend dev position')
    .setVersion('1.0')
    .addTag('backend')
    .build();
    
  const documentFactory = () => SwaggerModule.createDocument(app, configBuilder);

  SwaggerModule.setup('api', app, documentFactory);

  app.useGlobalPipes(new ValidationPipe())
  app.use(compression())
  app.use(helmet())
  await app.listen(process.env.PORT)
}
bootstrap()
