import { Module } from '@nestjs/common';
import { TypegooseModule } from 'nestjs-typegoose';
import { CountriesController } from '@/modules/countries/controller/countries.controller';
import { CountriesService } from '@/modules/countries/services/countries.service';
import { Country } from '@/models/country.entity';

@Module({
  imports: [TypegooseModule.forFeature([Country])],
  controllers: [CountriesController],
  providers: [CountriesService]
})
export class CountriesModule {}
