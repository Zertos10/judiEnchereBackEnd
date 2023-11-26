import { Controller, Delete, Get, HttpException, HttpStatus, Logger, Param, Req, UseGuards } from '@nestjs/common';
import { SalleEnchereService } from './salle-enchere.service';
import { AuthGuard } from '@nestjs/passport';
import { EncheresService } from 'src/encheres/encheres.service';

@Controller('salle-enchere')
export class SalleEnchereController {
    constructor(private salleEnchereService:SalleEnchereService,private enchereService:EncheresService){}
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
    @UseGuards(AuthGuard('jwt-admin'))
    @Get('session/launch')
    async startSession(){
        this.salleEnchereService.launchSession(0).then((value)=>{
            this.logger.log("Session "+value.id+" launched")
            return value
        }).catch((error)=>{
            this.logger.error(error)
            throw new HttpException('Session not found',HttpStatus.NOT_FOUND)
        })
    }
    @UseGuards(AuthGuard('jwt-admin'))
    @Get('session/start')
    async startAuction(){
        this.salleEnchereService.startSession()
    }

    //Termine une enchère en cours et pass à la suivante
    @UseGuards(AuthGuard('jwt-admin'))
    @Get('session/end')
    async endAuction(){
        this.salleEnchereService.endAuction()
    }

    //Supprimer les enchères de la session
    @UseGuards(AuthGuard('jwt-admin'))
    @Delete('session/')
    async deleteAuction(){
       return await this.enchereService.deleteAll()
    }
}
