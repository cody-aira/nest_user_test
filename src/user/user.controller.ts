import { Body, Controller, Post } from '@nestjs/common';
import { UserService } from './user.service';
import { AddUserRequest } from './dtos/add-user.request';
import { AddUserResponse } from './dtos/add-user.response';
import { ModifyUserRequest } from './dtos/modify-user.request';
import { ModifyUserResponse } from './dtos/modify-user.response';
import { DeleteUserRequest } from './dtos/delete-user.request';
import { DeleteUserResponse } from './dtos/delete-user.response';

@Controller('user')
export class UserController {
  constructor(private readonly userService: UserService) {}

  @Post('/addUser')
  public async addUser(@Body() request: AddUserRequest): Promise<AddUserResponse> {
    return await this.userService.addUser(request);
  }

  @Post('/modifyUser')
  public async modifyUser(@Body() request: ModifyUserRequest): Promise<ModifyUserResponse> {
    return await this.userService.modifyUser(request);
  }

  @Post('/deleteUser')
  public async deleteUser(@Body() request: DeleteUserRequest): Promise<DeleteUserResponse> {
    return await this.userService.deleteUser(request);
  }
}
