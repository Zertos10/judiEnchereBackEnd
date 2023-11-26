import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { AuctionHistoryEntity } from './auction-history.entity/auction-history.entity';
import { Repository } from 'typeorm';

@Injectable()
export class AuctionHistoryService {
    constructor(@InjectRepository(AuctionHistoryEntity) private auctionHistoryRepository:Repository<AuctionHistoryEntity> ){}
    async createHistory(auctionHistory : AuctionHistoryEntity){
        return await this.auctionHistoryRepository.save(auctionHistory)
    }
    /**
     *  Find all auction history
     * @returns All entries of auction history
     */
    async findAll(){
        return await this.auctionHistoryRepository.find()
    }
    /**
     *  Find history auction of a user
     * @param userId 
     * @returns 
     */
    async findByUser(userId:number){
        return this.auctionHistoryRepository.query(""+
        "SELECT auction_history.amountAuctionHistory,auction_history.statusAuctionHistory,auction_history.dateAddAuctionHistory,objet.idObject,objet.name,objet.startingPrice,enchere.dateStart "+ 
        "FROM auction_history INNER JOIN user ON user.id = auction_history.idUser "+ 
        "INNER JOIN objet ON objet.idObject = auction_history.idObject "+
        "INNER JOIN enchere ON enchere.id = auction_history.idEnchere "+
        "WHERE user.id = "+userId+";")
        .then((auctions)=>{return auctions})
        .catch((error)=>{console.log(error);return error})

    }
    /**
     *  Find all auction history by object id
     * @param objectId 
     * @returns Response
     */
    async findByObject(objectId:number){
        return this.auctionHistoryRepository.query(""+
        "SELECT auction_history.amountAuctionHistory,auction_history.statusAuctionHistory,auction_history.dateAddAuctionHistory,user.id,user.firstName,user.lastName,enchere.dateStart,enchere.id "+
        "FROM auction_history INNER JOIN user ON user.id = auction_history.idUser "+
        "INNER JOIN enchere ON enchere.id = auction_history.idEnchere "+
        "WHERE auction_history.idObject = "+objectId+";")
    }
    /**
     *  Find all auction history by auction id
     * @param auctionId 
     * @returns 
     */
    async findByAuction(auctionId:number){
        return this.auctionHistoryRepository.query(""+
        "SELECT auction_history.amountAuctionHistory,auction_history.statusAuctionHistory,auction_history.dateAddAuctionHistory,user.id,user.firstName,user.lastName, objet.idObject, objet.name "+
        "FROM auction_history INNER JOIN user ON user.id = auction_history.idUser "+
        "INNER JOIN objet ON objet.idObject = auction_history.idObject "+
        "INNER JOIN enchere ON enchere.id = auction_history.idEnchere "+
        "WHERE auction_history.idEnchere = "+auctionId+";")
    }
    async count(){
        return await this.auctionHistoryRepository.count()
    }
    /**
     *  Find last bidder of an auction
     * @param auctionId 
     * @returns 
     */
    async findLastBid(auctionId:number){
        return await this.auctionHistoryRepository.query(""+
        "SELECT auction_history.amountAuctionHistory,auction_history.statusAuctionHistory,auction_history.dateAddAuctionHistory,user.id,user.firstName,user.lastName, objet.idObject, objet.name "+
        "FROM auction_history INNER JOIN user ON user.id = auction_history.idUser "+
        "INNER JOIN objet ON objet.idObject = auction_history.idObject "+
        "INNER JOIN enchere ON enchere.id = auction_history.idEnchere "+
        "WHERE auction_history.idEnchere = "+auctionId+" AND auction_history.statusAuctionHistory = 'LAST';")
    }
    /**
     * Find the first bidder of an auction
     */
    async findFirstBidder(auctionId:number,objectId:number){
        return await this.auctionHistoryRepository.query(""+
        "SELECT idAuctionHistory FROM `auction_history` WHERE idObject ="+objectId+" AND idEnchere = "+auctionId+" AND statusAuctionHistory = 'FIRST';");
    }
    /**
     *  Change status of last bid to LAST
     * @param auctionId 
     * @returns 
     */
    async changeStatusLastBidder(auctionId:number){
        return await this.auctionHistoryRepository.query(""+
        "UPDATE auction_history SET auction_history.statusAuctionHistory = 'LAST' "+
        "WHERE auction_history.dateAddAuctionHistory = (SELECT MAX(auction_history.dateAddAuctionHistory) FROM auction_history)" + 
        "AND auction_history.idEnchere = "+auctionId+";")
    }
    /**
     * Delete history of an auction (WIP)
     * @param auctionId 
     * @returns 
     */
    async deleteHistoryOfAuction(auctionId:number){
        console.log(this.auctionHistoryRepository.createQueryBuilder("auction_history")
        .softDelete()
        .where("auction_history.idEnchere = :id",{id:auctionId}))
    }

}
