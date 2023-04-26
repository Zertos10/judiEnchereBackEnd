import { Injectable, Logger } from '@nestjs/common';
import { EnchereEntity } from './enchere.entity/enchere.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

@Injectable()
export class EncheresService {
    logger: Logger = new Logger("EncheresService") ;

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
        return new Promise(async (resolve,reject)=>{
           const currentPrice =(await this.encheresRepository.findOneBy({id:  id})).priceCurrent
           const newPrice = (Number(currentPrice) + 1)
           this.logger.log("newPrice : "+currentPrice + " + "+1+" = "+newPrice.valueOf())
            this.encheresRepository.update(id,{priceCurrent : newPrice.valueOf()})
            .then(()=>resolve(newPrice))
            .catch((error)=>reject(error))
        })
       
    }

    async deleteEnchere(enchere: EnchereEntity) {
        this.encheresRepository.delete(enchere);
    }
}
