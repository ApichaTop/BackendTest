import { prop, Ref } from '@typegoose/typegoose'
import { Country } from '@/models/country.entity'
import { ApiProperty } from '@nestjs/swagger'

export class User {
    @ApiProperty()
    @prop({ required: true, unique: true })
    email: string;

    @ApiProperty()
    @prop({ required: true })
    password: string;

    @ApiProperty({type: () => Country})
    @prop({ ref: () => Country })
    country: Ref<Country>;
}