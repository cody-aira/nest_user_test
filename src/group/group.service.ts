import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Group } from '../schema/group.schema';
import { Model } from 'mongoose';
import { AddGroupRequest } from './dtos/add-group.request';
import { AddGroupResponse } from './dtos/add-group.response';
import { ModifyGroupRequest } from './dtos/modify-group.request';
import { ModifyGroupResponse } from './dtos/modify-group.response';
import { DeleteGroupRequest } from './dtos/delete-group.request';
import { DeleteGroupResponse } from './dtos/delete-group.response';
import { ListGroupResponse } from './dtos/list-group.response';
import { randomUUID } from 'node:crypto';
import { User } from '../schema/user.schema';

@Injectable()
export class GroupService {
  constructor(
    @InjectModel(Group.name) private groupModel: Model<Group>,
    @InjectModel(User.name) private userModel: Model<User>,
  ) {}

  public async addGroup(request: AddGroupRequest): Promise<AddGroupResponse> {
    const existingGroup = await this.groupModel.findOne({ name: request.name }).exec();
    if (existingGroup) {
      return {
        result: false,
        _id: '',
        name: '',
        permission: '',
      };
    }

    const id = randomUUID();
    const newGroup = await this.groupModel.create({
      _id: id,
      name: request.name,
      permission: request.permission,
    });

    return {
      result: true,
      _id: id,
      name: newGroup.name,
      permission: newGroup.permission,
    };
  }

  public async deleteGroup(request: DeleteGroupRequest): Promise<DeleteGroupResponse> {
    const group = await this.groupModel.findOne({ name: request.name }).exec();
    if (!group) {
      return {
        result: false,
        message: 'Group not found',
      };
    }

    const usersInGroup = await this.userModel.find({ group: group._id }).exec();
    if (usersInGroup.length > 0) {
      return {
        result: false,
        message: 'Cannot delete group with associated users',
      };
    }

    await this.groupModel.deleteOne({ name: request.name }).exec();

    return {
      result: true,
      message: 'Group deleted successfully',
    };
  }

  public async listGroup(): Promise<ListGroupResponse> {
    try {
      const groups = await this.groupModel.find().exec();
      return {
        result: true,
        groups: groups.map(group => ({
          _id: group._id,
          name: group.name,
          permission: group.permission,
        })),
      };
    } catch (error) {
      return {
        result: false,
        groups: [],
      };
    }
  }

  public async modifyGroup(request: ModifyGroupRequest): Promise<ModifyGroupResponse> {
    const group = await this.groupModel.findOne({ name: request.name }).exec();
    if (!group) {
      return {
        result: false,
        message: 'Group not found',
      };
    }

    if (request.newName !== undefined) {
      const existingGroup = await this.groupModel.findOne({
        name: request.newName,
        _id: { $ne: group._id }
      }).exec();
      if (existingGroup) {
        return {
          result: false,
          message: 'Group name already exists',
        };
      }
      group.name = request.newName;
    }

    if (request.permission !== undefined) {
      group.permission = request.permission;
    }

    await group.save();

    return {
      result: true,
      message: 'Group modified successfully',
    };
  }
}