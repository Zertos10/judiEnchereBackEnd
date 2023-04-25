import { Injectable } from '@nestjs/common';
import { SalleEnchereGateway } from './salle-enchere.gateway';
import { Socket } from 'socket.io';
import { getServers } from 'dns';

@Injectable()
export class SalleEnchereService {
    private timer:number;
    //Remplacer par le produitRepository
    private products:any[];
    private productShow:any;
    //Lors qu'un objet est vendu il est supprimer de la pile product et ajouter à productSell 
    private productSell:any[];
    constructor(private salleEnchereGateway:SalleEnchereGateway){}

    //Ajouter la somme enchérie à l'enchère
    async addBid(id:number,roomId:number):Promise<string>{
       return this.sendNewBid().then(() => {return "Bid added"})
       .catch((err) => {return "Error"})
    }
    //Envoie le nouveau prix de l'enchère une fois que le bid est enregistré dans la base de données
    async sendNewBid(){
        this.salleEnchereGateway.getServer().to("room").emit("newBid",0)
    }
    //Envoie le temps restant de l'enchère
    async sendTimeLeft(){
        this.salleEnchereGateway.getServer().to("room").emit("timeLeft",this.timer)
    }
    //Envoie la fin de l'enchère
    async sendEndOfAuction(){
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
        client.emit("getProduct",this.productShow)
    }

    //Met a jour la base de données avec le nouveau bid
    updateAuctionBid(){}
    //Initialise le temps de l'enchère à chaque nouveau produit
    initTimer(initTime:number){}
    getProduct(){}
    //Crée une nouvelle enchère dans la base de données avec le nouveau produit
    createNewAuction(){

    }
    startSession(){}
    //Lors de la fin de l'enchère, met à jours la base de données des produits et met les enchères en attente
    endSession(){}

}
