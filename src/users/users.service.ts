import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { UserEntity } from './user.entity/user.entity';
import * as bcrypt from 'bcrypt';

@Injectable()
export class UsersService {

    constructor(@InjectRepository(UserEntity) private usersRepository: Repository<UserEntity>) { }

    async getUsers(): Promise<UserEntity[]> {
        return await this.usersRepository.find({relations:{role:true}});
    }

    async findOne(username: string): Promise<UserEntity | undefined> {
        let user= await this.usersRepository.find(
            {relations:{role:true},where:[{ "email": username}]});
            if(user.length==1){
                return user[0];
            }else{
                return undefined;
            }
        
    }

    async getUser(_id: number): Promise<UserEntity> {
        return await this.usersRepository.findOneBy({ "id": _id });
    }

    async createUser(user: UserEntity){
        if(user.password){
            const password= user.password;
            const saltOrRounds = 10;
            const hash = await bcrypt.hash(password, saltOrRounds);
            user.password=hash;
        }
        this.usersRepository.save(user);
    }

    async updateUser(user: UserEntity) {
        if(user.password){
            const password= user.password;
            const saltOrRounds = 10;
            const hash = await bcrypt.hash(password, saltOrRounds);
            user.password=hash;
        }
        this.usersRepository.save(user)
    }

    async deleteUser(user: UserEntity) {
        this.usersRepository.delete(user);
    }

    async saveorupdateRefreshToken(refreshToken:string,
        id:string, 
        refreshtokenexpires){
        await this.usersRepository.update(id,{refreshtoken:refreshToken, refreshtokenexpires});
    }
    async getHistoryPayment(){

    }



}



