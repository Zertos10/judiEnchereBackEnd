import {  Inject, Injectable, Logger, forwardRef } from '@nestjs/common';
import { EncheresService } from 'src/encheres/encheres.service';
import { EnchereEntity } from 'src/encheres/enchere.entity/enchere.entity';
import { Auction } from './auction/auction';
import { Socket } from 'socket.io';
import { SalleEnchereGateway } from './salle-enchere.gateway';
import { AuctionService } from './auction/auction/auction.service';
import { AuctionError } from './auction-enum';

@Injectable()
export class SalleEnchereService {
    private readonly logger:Logger = new Logger("SalleEnchereService")
    private currentAuction:Auction|undefined = undefined;
    private sessionEnchere:EnchereEntity|undefined = undefined;
    private productsId:number[] = []
    private timer:number = 0;
    constructor(
    @Inject(forwardRef(() => SalleEnchereGateway)) private salleEnchereGateway:SalleEnchereGateway,
    @Inject(forwardRef(() => EncheresService))private enchereService:EncheresService,
    @Inject(forwardRef(() => AuctionService)) private auctionService:AuctionService,
    ){
    }
    /**
     *  Ouvre la session d'enchère permettant aux utilisateurs de rejoindre la room
     *  @param idEnchere Id de l'enchère
     */
    public async launchSession(idEnchere:number){
       return this.enchereService.getEnchere(idEnchere).then((value)=>{
            this.logger.verbose(value.id)
            if(value.objets.length === 0){
                this.logger.error("error : "+AuctionError.AUCTION_PRODUCT_EMPTY)
                return Promise.reject(AuctionError.AUCTION_PRODUCT_EMPTY)
            }
            this.productsId = value.objets.map((objet)=>{return objet.idObject})
            this.logger.verbose(JSON.stringify(this.productsId))
            this.sessionEnchere = value
            this.logger.log("Session "+this.sessionEnchere.id+" launched")
            return Promise.resolve(value)
        }).catch((error)=>{
            this.logger.error("error : "+error)
            return Promise.reject(AuctionError.AUCTION_NOT_FOUND)
        })
    }
    /**
     * Lance la session et envoie le premier objet en enchère
     */
    public async startSession(){
        if(this.sessionEnchere === undefined){
            this.logger.error("error : "+AuctionError.AUCTION_SESSION_NOT_FOUND)
            return AuctionError.AUCTION_SESSION_NOT_FOUND
        }
        else{
            this.nextAuction()
            this.salleEnchereGateway.getServer().emit("getNotification",{
                type:"information",
                title:"Session started",
                message : "The session has started"
            })
            return true
        }
        
    }
    /**
     * Envoie le prochain objet en enchère
     */	
    public async nextAuction(){
        if(this.productsId.length === 0 || this.sessionEnchere.id < 0){
            if(this.productsId.length === 0){
                this.endSession()
                this.logger.error("error : "+AuctionError.AUCTION_PRODUCT_EMPTY)
                return AuctionError.AUCTION_PRODUCT_EMPTY}
            else if(this.sessionEnchere.id < 0){
                this.endSession()
                return AuctionError.AUCTION_SESSION_NOT_FOUND}
        }
        else{
            this.currentAuction = this.auctionService.createAuction(this.sessionEnchere,this.productsId[0])
            this.timer = Number(this.sessionEnchere.initialTime)
            this.salleEnchereGateway.getServer().emit("getProduct",this.currentAuction.getProduct)
            // this.logger.verbose(JSON.stringify(this.currentAuction.getProduct))
            console.log(this.currentAuction.getProduct)
            this.productsId.shift()
            this.auctionTimer()
            
        }
    }
    public joinRoom(sessionId:number,client:Socket){
        if(sessionId===this.sessionEnchere.id){
            client.emit("product",this.currentAuction.getProduct)
            return true
        }else{
            return false
        }
    }
    public async addBid(montant:number,idUser:number){
        const result = await this.currentAuction.setBid(montant,idUser)
        this.logger.debug("result : "+result)
        if(result){
            this.salleEnchereGateway.getServer().emit("getBid",this.currentAuction.getBid)
            this.salleEnchereGateway.getServer().emit("getNotification",{'type':'success','title':'Bid','message':'Your bid has been registered'})
            this.logger.verbose("Bid added")
            return Promise.resolve(result)
        } else {
            return Promise.reject(result)
        }
    }
    /**
     * Phase de transition entre deux enchères
     */
    public async transitonAuction(){
        let transitionTime = 10;
        const transitionRef =setInterval(()=>{
            this.salleEnchereGateway.getServer().emit("timeLeft",transitionTime)
            transitionTime--;
            if(transitionTime == 0){
                clearInterval(transitionRef)
                this.nextAuction()
            }
        },1000)
    }
    /**
     * Termine l'enchère et envoie le gagnant de l'enchère
     */
    public async endAuction(){
        this.salleEnchereGateway.getServer().emit("getWinner",this.currentAuction.getWinner)
        this.salleEnchereGateway.getServer().emit("endOfAuction",true)
        this.salleEnchereGateway.getServer().emit("getNotification",{
            type:"information",
            title:"Auction ended",
            message : this.currentAuction.getWinner+" has won the auction"+this.currentAuction.getProduct.name
        })
        this.currentAuction = undefined;
        this.transitonAuction()
    }
    /**
     * Fin de la session d'enchère détruit la room
     */
    public endSession(){
        this.sessionEnchere = undefined;
        this.salleEnchereGateway.getServer().emit("getNotification",{
            type:"information",
            title:"Session ended",
            message : "The session has ended"
        })
    }
    public async auctionTimer(){
     const auctionTimer = setInterval(()=>{
            this.salleEnchereGateway.getServer().emit("timeLeft",this.timer)
            this.timer--
            if(this.timer == 0){
                this.logger.verbose("Auction ended")
                clearInterval(auctionTimer)
                this.endAuction()
            }
        },1000)
    }
}
