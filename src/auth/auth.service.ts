import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { User } from '../schema/user.schema';
import { Model } from 'mongoose';

@Injectable()
export class AuthService {
  constructor(@InjectModel(User.name) private userModel: Model<User>) {}

  async checkUser(username: string, password: string): Promise<boolean> {
    const users = await this.userModel.find({ username: username }).exec();
    if (users.length > 0) return true;

    return false;
  }
}
