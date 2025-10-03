import * as fs from 'fs';
import * as path from 'path';
import * as csv from 'csv-parser';
import { NestFactory } from '@nestjs/core';
import { AppModule } from '@/app.module';
import { CountriesService } from '@/modules/countries/services/countries.service';

async function bootstrap() {
  const app = await NestFactory.createApplicationContext(AppModule);
  const countriesService = app.get(CountriesService);

  const filePath = path.resolve(__dirname, 'countries.csv');

  const countries: { name: string; code: string }[] = [];

  fs.createReadStream(filePath)
    .pipe(csv())
    .on('data', (row) => {
      countries.push({ name: row['Name'], code: row['Code'] });
    })
    .on('end', async () => {

      for (const country of countries) {
        try {
          await countriesService.create(country);
        } catch (err) {
          console.error(`Failed to insert ${country.name}:`, err.message);
        }
      }

      await app.close();
    });
}

bootstrap();
