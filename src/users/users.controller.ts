import {
  Controller,
  Get,
  Post,
  Delete,
  Patch,
  Put,
  Param,
  Query,
  Body,
  Req,
  ParseIntPipe,
  DefaultValuePipe,
  ValidationPipe,
} from '@nestjs/common';
import {CreateUserDto} from './dtos/create-user.dto';

@Controller('users')
export class UsersController {
  @Get('{/:id}')
  public getUsers(
    @Param('id', ParseIntPipe) id: number | undefined,
    @Query('limit', new DefaultValuePipe(10), ParseIntPipe) limit: number,
    @Query('page', new DefaultValuePipe(1), ParseIntPipe) page: number,
  ) {
    return `you sent a get request to... users endpoint`;
  }
  @Post()
  public createUser(
    @Body(new ValidationPipe()) request: CreateUserDto,~
  ) {
    console.log(request);
    return 'you sent a post request to users endpoint';
  }
}
