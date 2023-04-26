import { Injectable } from '@nestjs/common';
import { EnchereEntity } from './enchere.entity/enchere.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

@Injectable()
export class EncheresService {

    constructor(@InjectRepository(EnchereEntity) private encheresRepository: Repository<EnchereEntity>) { }

    async getEncheres(): Promise<EnchereEntity[]> {
        return await this.encheresRepository.find();
    }

    async getEnchere(_id: number): Promise<EnchereEntity> {
        return await this.encheresRepository.find({
            where: [{ "id": _id }]
        })[0];
    }

     async createEnchere(enchere: EnchereEntity) {
       return await this.encheresRepository.save(enchere)
    }


    async updateEnchere(enchere: EnchereEntity) {
        this.encheresRepository.save(enchere)
    }
    async addValue(id:number,value: number){
       return await this.encheresRepository.update(id,{priceCurrent : value})
    }

    async deleteEnchere(enchere: EnchereEntity) {
        this.encheresRepository.delete(enchere);
    }
}
