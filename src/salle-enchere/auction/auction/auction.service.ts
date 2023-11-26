import { Inject, Injectable, forwardRef } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { ObjetEntity } from 'src/objets/objet.entity/objet.entity';
import { UserEntity } from 'src/users/user.entity/user.entity';
import { Repository } from 'typeorm';
import { Auction } from '../auction';
import { EnchereEntity } from 'src/encheres/enchere.entity/enchere.entity';
import { AuctionHistoryService } from 'src/auction-history/auction-history.service';
import { UsersService } from 'src/users/users.service';
import { ObjetsService } from 'src/objets/objets.service';

@Injectable()
export class AuctionService {
    constructor(
        @Inject(forwardRef(() => ObjetsService)) private objetService: ObjetsService,
        @Inject(forwardRef(() => UsersService))private userService: UsersService,
        @Inject(forwardRef(() => AuctionHistoryService))private auctionHistoryService:AuctionHistoryService,
        )
        {}
    createAuction(currentAuction:EnchereEntity,productId:number):Auction{
        return new Auction(currentAuction,productId,this.objetService,this.userService,this.auctionHistoryService)
    }
}
