import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ObjetsModule } from './objets/objets.module';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UsersModule } from './users/users.module';
import { RolesModule } from './roles/roles.module';
import { EncheresModule } from './encheres/encheres.module';
import { AuthModule } from './auth/auth.module';
import { SalleEnchereModule } from './salle-enchere/salle-enchere.module';
import { PaymentsModule } from './payments/payments.module';
import { AuctionHistoryModule } from './auction-history/auction-history.module';

@Module({
  imports: [TypeOrmModule.forRoot({
    "type": "mysql",
    "host":  "localhost",
    "port":  3306,
    "username": "root",
    "password": "",
    "database": "judenchere3",
    "entities": ["dist/**/**.entity{.ts,.js}"],
    "synchronize": true,
    "migrationsRun": false
    }),
    ObjetsModule,
    UsersModule,
    RolesModule,
    EncheresModule,
    AuthModule,
    SalleEnchereModule,
    PaymentsModule,
    AuctionHistoryModule,
    ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
