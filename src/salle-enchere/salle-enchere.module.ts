import { Module } from '@nestjs/common';
import { SalleEnchereService } from './salle-enchere.service';
import { SalleEnchereGateway } from './salle-enchere.gateway';
import { SalleEnchereController } from './salle-enchere.controller';
import { ObjetsModule } from 'src/objets/objets.module';
import { EncheresModule } from 'src/encheres/encheres.module';
import { UsersModule } from 'src/users/users.module';

@Module({
  providers: [SalleEnchereService, SalleEnchereGateway],
  imports: [SalleEnchereModule,ObjetsModule,EncheresModule,UsersModule],
  controllers: [SalleEnchereController],
  exports : [SalleEnchereService,SalleEnchereGateway]
})
export class SalleEnchereModule {}
