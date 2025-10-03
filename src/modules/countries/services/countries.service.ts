import { Injectable } from '@nestjs/common'
import { InjectModel } from 'nestjs-typegoose'
import { ModelType } from '@typegoose/typegoose/lib/types'
import { Country } from '@/models/country.entity'

@Injectable()
export class CountriesService {
  constructor(@InjectModel(Country) private readonly countryModel: ModelType<Country>) {}

  async create(data: { name: string; code: string }) {
    const exists = await this.countryModel.findOne({ code: data.code }).exec()
    if (exists) {
        return exists
    }
    const country = new this.countryModel(data)
    return country.save()
  }

  async findAll() {
    return this.countryModel.find().exec()
  }
}
