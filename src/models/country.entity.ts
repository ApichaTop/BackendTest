import { prop } from "@typegoose/typegoose";
import { ApiProperty } from "@nestjs/swagger";

export class Country {
    @ApiProperty()
    @prop({ required: true })
    name: string

    @ApiProperty()
    @prop({ required: true, unique: true })
    code: string
}