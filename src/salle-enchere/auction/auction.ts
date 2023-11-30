import { AuctionHistoryEntity } from "src/auction-history/auction-history.entity/auction-history.entity";
import { AuctionHistoryService } from "src/auction-history/auction-history.service";
import { EnchereEntity } from "src/encheres/enchere.entity/enchere.entity";
import { ObjetEntity } from "src/objets/objet.entity/objet.entity";
import { ObjetsService } from "src/objets/objets.service";
import { UserEntity } from "src/users/user.entity/user.entity";
import { UsersService } from "src/users/users.service";
import { In, Repository } from "typeorm";
import { AuctionBidStatus, AuctionError } from "../auction-enum";

export class Auction {
    private bid:number = 0;
    private product:ObjetEntity|undefined = undefined;
    private winner:UserEntity|undefined = undefined;
    private errorState:AuctionError|undefined = undefined;
    private enchere:EnchereEntity|undefined = undefined;

    constructor(enchere:EnchereEntity,idProduct:number,
        private objetsService:ObjetsService,
        private usersService:UsersService,
        private auctionHistoryService:AuctionHistoryService,
        )
    {
        this.enchere = enchere;
        enchere.objets.forEach((objet)=>{
            objet.idObject === idProduct ? this.product = objet : undefined;
        })
    }

    /**
     * Retourne le montant actuelle de l'enchère
     */
    get getBid(){
        return this.bid;
    }
    /**
     *  Modifie le montant de l'enchère
     * @param bid 
     * @returns 
     */
    public async setBid(bid:number,idUser:number){
        const user = await this.usersService.getUser(idUser).then((value)=>{
            return value
        }).catch((error)=>{
            return AuctionError.USER_NOT_FOUND
        })
        if(!(user instanceof UserEntity)){
            return Promise.reject(AuctionError.USER_NOT_FOUND);
        }
        if(bid > this.bid){
            this.bid += bid
            if(this.checkBid(user)){
                this.archiveBidHistory(user,bid)
            }
            else{
                return Promise.reject(AuctionError.BID_TOO_LOW)
            }
            return Promise.resolve(this.bid)
        }else{
            return Promise.reject(AuctionError.BID_NOT_AUTHORIZED)
        }
    }
    /**
     * Verifie si l'utilisateur peut enchérir
     * @param user  Utilisateur qui souhaite enchérir
     */
    private checkBid(user:UserEntity){
        if(user.payment.balancePayment < this.bid){
            return false;
        }
        return true;
    }
    /**
     * Retourne l'objet en enchère
     */
    get getProduct():ObjetEntity{
        return this.product;
    }
    /**
     * Retourne le gagnant de l'enchère
     */
    get getWinner(){
        return (this.winner) ?  (this.winner.firstname + " " + this.winner.lastname) : ("Aucun gagnant");
    }
    /**
     * Archive les offres émise sur l'enchère dans la base de donnée
     */
    private async archiveBidHistory(user:UserEntity,bid:number){
       const bidStatus =  await this.auctionHistoryService.findFirstBidder(this.enchere.id,this.product.idObject)
        .then((value)=>{
            return AuctionBidStatus.BID;
        })
        .catch((error)=>{
            return AuctionBidStatus.FIRST;
        })
        const auctionHistory:AuctionHistoryEntity = {
            amountAuctionHistory: bid,
            statusAuctionHistory: bidStatus,
            dateAddAuctionHistory: new Date(),
            enchere: this.enchere,
            objet: this.product,
            user: user,
            idAuctionHistory: await this.auctionHistoryService.count()
        }
        this.auctionHistoryService.createHistory(auctionHistory)

    }
}
