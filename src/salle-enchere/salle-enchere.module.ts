import { Module } from '@nestjs/common';
import { SalleEnchereService } from './salle-enchere.service';
import { SalleEnchereGateway } from './salle-enchere.gateway';
import { SalleEnchereController } from './salle-enchere.controller';

@Module({
  providers: [SalleEnchereService, SalleEnchereGateway],
  imports: [SalleEnchereModule],
  controllers: [SalleEnchereController],
  exports : [SalleEnchereService,SalleEnchereGateway]
})
export class SalleEnchereModule {}
