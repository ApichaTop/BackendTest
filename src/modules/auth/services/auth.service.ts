import { Injectable, BadRequestException, UnauthorizedException, NotFoundException } from '@nestjs/common'
import { JwtService } from '@nestjs/jwt'
import { InjectModel } from 'nestjs-typegoose'
import { ModelType } from '@typegoose/typegoose/lib/types'
import { User } from '@/models/user.entity'
import { Country } from '@/models/country.entity'
import * as bcrypt from 'bcrypt'

@Injectable()
export class AuthService {
  constructor(
    @InjectModel(User) private readonly userModel: ModelType<User>,
    @InjectModel(Country) private readonly countryModel: ModelType<Country>,
    private readonly jwtService: JwtService,
  ) {}

  async register(email: string, password: string, countryCode: string) {
    const exists = await this.userModel.findOne({ email }).exec()
    if (exists) {
      throw new BadRequestException('Email already registered')
    }

    const country = await this.countryModel.findOne({ code: countryCode }).exec()
    if (!country) {
      throw new NotFoundException(`Country with code "${countryCode}" not found`)
    }

    const hashed = await bcrypt.hash(password, 10)
    const user = new this.userModel({ email, password: hashed, country: country._id })

    return user.save()
  }

  async login(email: string, password: string) {
    const user = await this.userModel.findOne({ email }).exec()
    if (!user) {
      throw new UnauthorizedException('Invalid Credentials')
    }

    const valid = await bcrypt.compare(password, user.password)
    if (!valid) {
      throw new UnauthorizedException('Invalid Credentials')
    }

    const payload = { sub: user._id, email: user.email }
    const token = await this.jwtService.signAsync(payload)

    return { access_token: token }
  }

  async fetchAllUsers() {
    return this.userModel.find().populate('country').select('-password').exec()
  }

  async verifyToken(token: string) {
    try {
      const decoded = await this.jwtService.verifyAsync(token)
      return decoded
    } catch (e) {
      console.log(e)
      throw new UnauthorizedException('Invalid token')
    }
  }
}
