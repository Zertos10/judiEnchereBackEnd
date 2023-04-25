import { Controller, Get } from '@nestjs/common';

@Controller('salle-enchere')
export class SalleEnchereController {
    constructor(){}

    //Liste tous les enchères en cours
    @Get()
    async getAuctions(){}
    //Obtiens les informations d'une enchère en cours
    @Get(':id')
    async getAuction(){}
    //Commence une session d'enchère
    @Get('start')
    async startSession(){}
    //Termine une enchère en cours et pass à la suivante
    @Get('end')
    async endAuction(){}
}
