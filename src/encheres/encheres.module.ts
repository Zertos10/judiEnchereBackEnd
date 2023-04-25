import { Module } from '@nestjs/common';
import { EncheresService } from './encheres.service';
import { EncheresController } from './encheres.controller';
import { EnchereEntity } from './enchere.entity/enchere.entity';
import { TypeOrmModule } from '@nestjs/typeorm';

@Module({
  imports: [TypeOrmModule.forFeature([EnchereEntity])],
  providers: [EncheresService],
  controllers: [EncheresController],
  exports: [EncheresService]
})
export class EncheresModule {}
