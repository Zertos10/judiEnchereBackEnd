import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ObjetsModule } from './objets/objets.module';
import { TypeOrmModule } from '@nestjs/typeorm';

@Module({
  imports: [TypeOrmModule.forRoot({
    "type": "mysql",
    "host":  "localhost",
    "port":  3306,
    "username": "root",
    "password": "",
    "database": "judEnchere",
    "entities": ["dist/**/**.entity{.ts,.js}"],
    "synchronize": true,
    "migrationsRun": false
    }),
    ObjetsModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
