import { Body, Controller, Post } from '@nestjs/common';
import { UsersService } from './users.service';
import { CreateUserDTO } from './users.dto';

@Controller('users')
export class UsersController {

    constructor(
        private userService: UsersService
    ) {}

    @Post('/createUser')
    public async createUser(@Body() payload: CreateUserDTO) {
        const res = await this.userService?.createUser(payload) 
        return res
    }
}
