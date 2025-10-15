import { Body, Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { User } from '../schema/user.schema';
import { Group } from '../schema/group.schema';
import { Model } from 'mongoose';
import { AddUserRequest } from './dtos/add-user.request';
import { AddUserResponse } from './dtos/add-user.response';
import { ModifyUserRequest } from './dtos/modify-user.request';
import { ModifyUserResponse } from './dtos/modify-user.response';
import { DeleteUserRequest } from './dtos/delete-user.request';
import { DeleteUserResponse } from './dtos/delete-user.response';
import { randomUUID } from 'node:crypto';

@Injectable()
export class UserService {
  constructor(
    @InjectModel(User.name) private userModel: Model<User>,
    @InjectModel(Group.name) private groupModel: Model<Group>,
  ) {}

  public async addUser(request: AddUserRequest): Promise<AddUserResponse> {
    const selector = await this.userModel.find({ username: request.username }).exec();
    if (!selector || selector.length > 0) {
      return {
        result: false,
        _id: '',
        username: '',
      };
    }

    let groupId: string | undefined;
    if (request.groupName) {
      const group = await this.groupModel.findOne({ name: request.groupName }).exec();
      if (!group) {
        return {
          result: false,
          _id: '',
          username: '',
        };
      }
      groupId = group._id;
    }

    const id = randomUUID();
    await this.userModel.create({
      _id: id,
      username: request.username,
      password: request.password,
      group: groupId,
    });

    return {
      result: true,
      _id: id,
      username: request.username,
    };
  }

  public async modifyUser(request: ModifyUserRequest): Promise<ModifyUserResponse> {
    const user = await this.userModel.findOne({ username: request.username }).exec();
    if (!user) {
      return {
        result: false,
        message: 'User not found',
      };
    }

    if (request.newUsername !== undefined) {
      const existingUser = await this.userModel.findOne({
        username: request.newUsername,
        _id: { $ne: user._id },
      }).exec();
      if (existingUser) {
        return {
          result: false,
          message: 'Username already exists',
        };
      }
      user.username = request.newUsername;
    }

    if (request.password !== undefined) {
      user.password = request.password;
    }

    if (request.groupName !== undefined) {
      if (request.groupName === '') {
        user.group = undefined;
      } else {
        const group = await this.groupModel.findOne({ name: request.groupName }).exec();
        if (!group) {
          return {
            result: false,
            message: 'Group not found',
          };
        }
        user.group = group._id;
      }
    }

    await user.save();

    return {
      result: true,
      message: 'User modified successfully',
    };
  }

  public async deleteUser(request: DeleteUserRequest): Promise<DeleteUserResponse> {
    const user = await this.userModel.findOne({ username: request.username }).exec();
    if (!user) {
      return {
        result: false,
        message: 'User not found',
      };
    }

    await this.userModel.deleteOne({ username: request.username }).exec();

    return {
      result: true,
      message: 'User deleted successfully',
    };
  }
}
