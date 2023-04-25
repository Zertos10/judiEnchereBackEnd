import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
<<<<<<< HEAD
import { ObjetsModule } from './objets/objets.module';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UsersModule } from './users/users.module';
import { RolesModule } from './roles/roles.module';
import { EncheresModule } from './encheres/encheres.module';
import { AuthModule } from './auth/auth.module';

@Module({
  imports: [TypeOrmModule.forRoot({
    "type": "mysql",
    "host":  "localhost",
    "port":  3306,
    "username": "root",
    "password": "",
    "database": "judenchere",
    "entities": ["dist/**/**.entity{.ts,.js}"],
    "synchronize": true,
    "migrationsRun": false
    }),
    ObjetsModule,
    UsersModule,
    RolesModule,
    EncheresModule,
    AuthModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
