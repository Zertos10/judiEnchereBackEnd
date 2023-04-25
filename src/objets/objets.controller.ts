
import { Controller, Post, Body, Get, Put, Delete,Param} from '@nestjs/common';
import { ObjetEntity } from './objet.entity/objet.entity';
import { ObjetsService } from './objets.service';

@Controller('objets')
export class ObjetsController {

    constructor(private service: ObjetsService) { }

    @Get()
    getAll(@Param() params) {
        return this.service.getObjets();
    }

    @Get(':id')
    get(@Param() params) {
        return this.service.getObjet(params.id);
    }

    @Post()
    create(@Body() objet: ObjetEntity) {
        return this.service.createObjet(objet);
    }

    @Put()
    update(@Body() objet: ObjetEntity) {
        return this.service.updateObjet(objet);
    }

    @Delete(':id')
    deleteUser(@Param() params) {
        return this.service.deleteObjet(params.id);
    }
}