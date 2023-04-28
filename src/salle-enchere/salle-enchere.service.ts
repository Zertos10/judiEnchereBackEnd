import { Inject, Injectable, Logger, forwardRef } from '@nestjs/common';
import { SalleEnchereGateway } from './salle-enchere.gateway';
import { Socket } from 'socket.io';
import { ObjetsService } from 'src/objets/objets.service';
import { EncheresService } from 'src/encheres/encheres.service';
import { EnchereEntity } from 'src/encheres/enchere.entity/enchere.entity';
import { ObjetEntity } from 'src/objets/objet.entity/objet.entity';
import { UserEntity } from 'src/users/user.entity/user.entity';
import { UsersService } from 'src/users/users.service';

@Injectable()
export class SalleEnchereService {
    private logger:Logger = new Logger("SalleEnchereService");
    private timer:number = 0;
    //Remplacer par le produitRepository
    private products:ObjetEntity[] = [];
    private productShow:ObjetEntity = null;
    private lastBidUser:UserEntity = null;
    private enchereId:number = -1;
    private status:number = 0;
    //Lors qu'un objet est vendu il est supprimer de la pile product et ajouter à productSell 
    private productSell:ObjetEntity[] = [];
    constructor(@Inject(forwardRef(() => SalleEnchereGateway))private salleEnchereGateway:SalleEnchereGateway,
    @Inject(ObjetsService) private objetService:ObjetsService,
    @Inject(EncheresService) private readonly enchereService:EncheresService,
    @Inject(UsersService) private readonly userService:UsersService){}

    //Ajouter la somme enchérie à l'enchère
    async addBid(value:number,idUser?:number,roomId?:number):Promise<string>{
       return new Promise((resolve,reject)=>{
        if(this.status = 2) reject("Auction ended") 
        this.logger.debug("addBid"+value)
        if(value <=0) reject("Bid must be greater than 0")
        if(this.enchereId == -1){
            reject("No auction")
        }
        else{
            this.userService.getUser(idUser).then((user)=>{
                this.lastBidUser = user
                this.logger.debug("EnchereId : "+this.enchereId)
                this.enchereService.addValue(this.enchereId,value)
                .then((newValue:number) => {
                    this.sendNewBid(newValue)
                    this.logger.debug("Bid added")
                    resolve("Bid added")
                })
                .catch((err) => {reject("Bid not added")})
            })
            .catch((err) => {reject("User not found")})
       }
    })
    }
    //Envoie le nouveau prix de l'enchère une fois que le bid est enregistré dans la base de données
    sendNewBid(current:number){
       return this.salleEnchereGateway.getServer().to("room").emit("newBid",current)
    }
    //Envoie le temps restant de l'enchère
    async sendTimeLeft(){
        this.salleEnchereGateway.getServer().to("room").emit("timeLeft",this.timer)
    }
    //Envoie la fin de l'enchère
    sendEndOfAuction(){
        this.salleEnchereGateway.getServer().to("room").emit("endOfAuction",true);
    }
    //Envoie le gagnant de l'enchère
    async sendWinner(){
        this.logger.debug("enchere: "+ this.enchereId)
        const price = await this.enchereService.getCurrency(this.enchereId).then((enchere:Number) => {this.logger.debug("enchere : "+enchere); return enchere}).catch((err) => {this.logger.error(err); return 0})
        this.logger.debug("sendWinner : "+price)
        this.salleEnchereGateway.getServer().to("room").emit("getWinner",{winner:(this.lastBidUser)? this.lastBidUser.lastname +" "+ this.lastBidUser.firstname: "unknown",product:this.productSell[this.productSell.length-1],
        finalBid:price})
    }
    //Envoie le nouveau produit à toute la salle d'enchère
    async sendNewAuctionAll(){
        this.salleEnchereGateway.getServer().to("room").emit("getProduct",this.productShow)
    }
    //Envoie le produit à la personne qui rejoint la room
    async sendProductAuction(client:Socket){
        if(this.enchereId === -1){
            return "No auction"
        }
        else{
            client.emit("getProduct",this.productShow)
        }
    }
    //Initialise le temps de l'enchère à chaque nouveau produit
    initTimer(initTime:number){
        this.timer = initTime;
    }
    //Obtiens la liste de produit mis en vente
    async getProducts(){
        this.logger.debug("getProduct")
       return this.objetService.getObjets().then((productService) => {
            return productService;
        }).catch((err) => {this.logger.error(err) ; return null})
    }
    //Crée une nouvelle enchère dans la base de données avec le nouveau produit
    async createNewAuction(){
        return new Promise<void>((resolve,reject) => {
            let date:Date  = new Date(Date.now());
            this.logger.log("Create Auction : "+this.productShow.name);
            //Résoudre problème id duplicate
            try{
                this.enchereService.createEnchere({
                    timeInitial: "30",
                    priceCurrent: this.productShow.priceInitial,
                    dateStart:  date.toUTCString(),
                    id:null,
                    time : "0",
                    users : [],
                    objet : this.productShow,
                 }).then((enchere:EnchereEntity) => {
                    this.logger.debug(enchere);
                    this.enchereId = enchere.id;
                    this.initTimer(30)
                    this.sendNewAuctionAll()
                    this.auctionManager()
                    resolve()
                 }).catch((err) => {
                    if(err = "ER_DUP_ENTRY"){
                        this.logger.error("Duplicate entry")
                        this.endAuction()
                    }else{
                        this.logger.error(err); 
                    }    
                })     
            }catch(err){
            }
            
        })
        }
        //Gère le temps de l'enchère
    async auctionManager(){
        let chrono =setInterval(() =>{
            switch(this.timer){
                case 0:
                    this.sendEndOfAuction()
                    break;
                case -1:
                    this.endAuction()
                    this.logger.log("End of auction")
                    clearInterval(chrono)
                    break;
                default:
                    this.sendTimeLeft()
                    break;
            }
            this.timer--;
        },1000)
        return chrono
    }
    async endAuction(){
        return new Promise((resolve,reject) => {
            this.sendWinner()

            if(this.products.length > 0){
                this.productSell.push(this.productShow)
                this.productShow = this.products.shift();
                this.logger.debug(JSON.stringify(this.productShow))
                this.createNewAuction().then(() => {
                    resolve("Auction created")
                })
                .catch((err) => {})
            }else{
                this.endSession()
            }
        })
        
    }
    async startSession(){
        return new Promise((resolve,reject) => {
                this.getProducts().then((productService) => {
                    if(productService.length === 0){
                        reject("No product")
                    }
                    this.logger.debug("Size pool"+ productService.length)
                    this.products = productService;
                    this.productShow = this.products.shift();
                    this.createNewAuction().then(() => {
                        resolve("Session started")
                    }).catch((err) => {reject(err)})
                })
        })
        
    }
    //Lors de la fin de l'enchère, met à jours la base de données des produits et met les enchères en attente
    endSession(){
        this.logger.log("End session")
    }

}
