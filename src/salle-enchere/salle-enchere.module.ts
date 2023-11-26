import { Module } from '@nestjs/common';
import { SalleEnchereService } from './salle-enchere.service';
import { SalleEnchereGateway } from './salle-enchere.gateway';
import { SalleEnchereController } from './salle-enchere.controller';
import { ObjetsModule } from 'src/objets/objets.module';
import { EncheresModule } from 'src/encheres/encheres.module';
import { UsersModule } from 'src/users/users.module';
import { AuctionService } from './auction/auction/auction.service';
import { AuctionHistoryModule } from 'src/auction-history/auction-history.module';

@Module({
  providers: [SalleEnchereService, SalleEnchereGateway, AuctionService],
  imports: [SalleEnchereModule,ObjetsModule,EncheresModule,UsersModule,AuctionHistoryModule],
  controllers: [SalleEnchereController],
  exports : [SalleEnchereService,SalleEnchereGateway]
})
export class SalleEnchereModule {}
