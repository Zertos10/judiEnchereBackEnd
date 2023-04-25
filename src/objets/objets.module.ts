import { Module } from '@nestjs/common';
import { ObjetsService } from './objets.service';
import { ObjetsController } from './objets.controller';
import { ObjetEntity } from './objet.entity/objet.entity';
import { TypeOrmModule } from '@nestjs/typeorm';

@Module({
  imports: [TypeOrmModule.forFeature([ObjetEntity])],
  providers: [ObjetsService],
  controllers: [ObjetsController],
  exports: [ObjetsService]
})
export class ObjetsModule {}
