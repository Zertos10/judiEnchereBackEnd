import { Module } from '@nestjs/common';
import { ObjetsService } from './objets.service';
import { ObjetsController } from './objets.controller';
import { ObjetEntity } from './objet.entity/objet.entity';
import { TypeOrmModule } from '@nestjs/typeorm';
import { CategoryEntity } from './category.entity/category.entity';

@Module({
  imports: [TypeOrmModule.forFeature([ObjetEntity,CategoryEntity])],
  providers: [ObjetsService],
  controllers: [ObjetsController],
  exports: [ObjetsService]
})
export class ObjetsModule {}
