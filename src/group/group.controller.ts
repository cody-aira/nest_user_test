import { Body, Controller, Post } from '@nestjs/common';
import { GroupService } from './group.service';
import { AddGroupRequest } from './dtos/add-group.request';
import { AddGroupResponse } from './dtos/add-group.response';
import { DeleteGroupRequest } from './dtos/delete-group.request';
import { DeleteGroupResponse } from './dtos/delete-group.response';
import { ListGroupResponse } from './dtos/list-group.response';
import { ModifyGroupRequest } from './dtos/modify-group.request';
import { ModifyGroupResponse } from './dtos/modify-group.response';

@Controller('group')
export class GroupController {
  constructor(private readonly groupService: GroupService) {}

  @Post('/addGroup')
  public async addGroup(@Body() request: AddGroupRequest): Promise<AddGroupResponse> {
    return await this.groupService.addGroup(request);
  }

  @Post('/deleteGroup')
  public async deleteGroup(@Body() request: DeleteGroupRequest): Promise<DeleteGroupResponse> {
    return await this.groupService.deleteGroup(request);
  }

  @Post('/listGroup')
  public async listGroup(): Promise<ListGroupResponse> {
    return await this.groupService.listGroup();
  }

  @Post('/modifyGroup')
  public async modifyGroup(@Body() request: ModifyGroupRequest): Promise<ModifyGroupResponse> {
    return await this.groupService.modifyGroup(request);
  }
}