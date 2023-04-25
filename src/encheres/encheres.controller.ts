import { Controller, Post, Body, Get, Put, Delete,Param} from '@nestjs/common';
import { EnchereEntity } from './enchere.entity/enchere.entity';
import { EncheresService } from './encheres.service';

@Controller('encheres')
export class EncheresController {

    constructor(private service: EncheresService) { }

    @Get()
    getAll(@Param() params) {
        return this.service.getEncheres();
    }

    @Get(':id')
    get(@Param() params) {
        return this.service.getEnchere(params.id);
    }

    @Post()
    create(@Body() enchere: EnchereEntity) {
        return this.service.createEnchere(enchere);
    }

    @Put()
    update(@Body() enchere: EnchereEntity) {
        return this.service.updateEnchere(enchere);
    }

    @Delete(':id')
    deleteUser(@Param() params) {
        return this.service.deleteEnchere(params.id);
    }
}
