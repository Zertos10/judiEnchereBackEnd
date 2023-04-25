import { Controller, Post, Body, Get, Put, Delete,Param} from '@nestjs/common';
import { RoleEntity } from './role.entity/role.entity';
import { RolesService } from './Roles.service';



@Controller('roles')
export class RolesController {
    
    constructor() { }

    @Get()
    getAll(@Param() params) {
        // return this.service.getRoles();
    }

    @Get(':id')
    get(@Param() params) {
        // return this.service.getRole(params.id);
    }

    @Post()
    create(@Body() role: RoleEntity) {
        // return this.service.createRole(role);
    }

    @Put()
    update(@Body() param: number, role: RoleEntity) {
        // return this.service.updateRole(param, role);
    }

    @Delete(':id')
    deleteUser(@Param() params) {
        // return this.service.deleteRole(params.id);
    }
}
