import { Controller, Get, Logger } from '@nestjs/common';
import { SalleEnchereService } from './salle-enchere.service';

@Controller('salle-enchere')
export class SalleEnchereController {
    constructor(private salleEnchereService:SalleEnchereService){}
    private logger:Logger = new Logger("SalleEnchereController")

    //Liste tous les enchères en cours
    @Get()
    async getAuctions(){
        this.logger.log("getAuctions")
        return "getAuctions"
    }
    //Obtiens les informations d'une enchère en cours
    @Get(':id')
    async getCurrentAuction(){

    }
    //Commence une session d'enchère
    @Get('session/start')
    async startSession(){
        this.salleEnchereService.startSession().then((value)=>{
            return value;
        })
    }
    //Termine une enchère en cours et pass à la suivante
    @Get('session/end')
    async endAuction(){}
}
