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
    private timer:number;
    //Remplacer par le produitRepository
    private products:ObjetEntity[] = [];
    private productShow:ObjetEntity = null;
    private lastBidUser:UserEntity = null;
    private enchereId:number = -1;
    //Lors qu'un objet est vendu il est supprimer de la pile product et ajouter à productSell 
    private productSell:ObjetEntity[];
    constructor(@Inject(forwardRef(() => SalleEnchereGateway))private salleEnchereGateway:SalleEnchereGateway,
    @Inject(ObjetsService) private objetService:ObjetsService,
    @Inject(EncheresService) private readonly enchereService:EncheresService,
    @Inject(UsersService) private readonly userService:UsersService){}

    //Ajouter la somme enchérie à l'enchère
    async addBid(id:number,roomId:number,value:number):Promise<string>{
       return new Promise((resolve,reject)=>{
        if(this.enchereId == -1){
            reject("No auction")
        }
        else{
            this.userService.getUser(id).then((user)=>{
                this.lastBidUser = user
                this.enchereService.addValue(this.enchereId,value)
                .then(() => {
                    this.sendNewBid(value)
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
        this.salleEnchereGateway.getServer().to("room").emit("getWinner",{winner:"",product:{},finalBid:0})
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
            this.enchereService.createEnchere({
                timeInitial: "60",
                priceCurrent: 0,
                dateStart:  date.toUTCString(),
                time : "0",
                id : null,
                objet : this.productShow,
             }).then((enchere:EnchereEntity) => {
                this.logger.debug(enchere);
                this.enchereId = enchere.id;
                this.timer =  Number.parseInt(enchere.timeInitial);
                this.sendNewAuctionAll()
                resolve()
             }).catch((err) => {this.logger.error(err); reject(err)})     
        })
    }
    async auctionManager(){
        let chrono =setInterval(() =>{
            switch(this.timer){
                case 0:
                    this.endAuction()
                    break;
                case -2:
                    clearInterval(chrono)
                    this.initTimer(60)
                    break;
                default:
                    this.sendTimeLeft()
                    break;
            }
            this.timer--;
        },1000)
    }
    endAuction(){
        this.sendEndOfAuction()
        this.sendWinner()
        this.productSell.push(this.productShow)
        if(this.products.length > 0){
            this.sendNewAuctionAll()
        }else{
            this.endSession()
        }
    }
    startSession(){
        this.getProducts().then((productService) => {
            this.products = productService;
            this.productShow = this.products.shift();
            this.createNewAuction().then(() => {
                
            })
        })
    }
    //Lors de la fin de l'enchère, met à jours la base de données des produits et met les enchères en attente
    endSession(){

    }

}
