import { Injectable, Logger } from '@nestjs/common';
import { EnchereEntity } from './enchere.entity/enchere.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { QueryFailedError, Repository } from 'typeorm';

@Injectable()
export class EncheresService {
    logger: Logger = new Logger("EncheresService") ;

    constructor(@InjectRepository(EnchereEntity) private encheresRepository: Repository<EnchereEntity>) { }

    async getEncheres(): Promise<EnchereEntity[]> {
        return await this.encheresRepository.find();
    }

    async getEnchere(_id: number): Promise<EnchereEntity|undefined> {
        console.log("id:"+ _id)
        return await this.encheresRepository.findOne({
            where: { "id": _id },relations: {objets:true}
        }).then((enchere) => { return Promise.resolve(enchere)})
        .catch(()=>{return Promise.reject(undefined)});
    }
    async getCurrency(id: number): Promise<number> {
        return await this.encheresRepository.findOneBy({ id: id})
        .then((enchere)=>{return enchere.priceCurrent})
        .catch((error)=>{return error});
    }

     async createEnchere(enchere: EnchereEntity) {
        return new Promise(async (resolve,reject)=>{
            try{
                resolve(await this.encheresRepository.save(enchere))
            }catch(error){
                if(error.code === "ER_DUP_ENTRY"){
                    reject("ER_DUP_ENTRY")
                }
                this.logger.error(error)
                reject(error.code)
            }
        })
       
    }
    async createEnchereC(enchere: EnchereEntity) {
        return new Promise(async (resolve,reject)=>{
            try{
                 resolve(await this.encheresRepository.createQueryBuilder()
                .insert()
                .into('enchere')
                .values([
                    { 
                    initialTime: enchere.initialTime,
                    priceCurrent: enchere.priceCurrent,
                    dateStart:  enchere.dateStart,
                    }
                ])
                .execute())
            }catch(error){
                
            }
        })
        
    }
    async updateEnchere(enchere: EnchereEntity) {
        this.encheresRepository.save(enchere)
    }
    async addValue(id:number,value: number){
        return new Promise(async (resolve,reject)=>{
           const currentPrice =(await this.encheresRepository.findOneBy({id:  id})).priceCurrent
           const newPrice = (Number(currentPrice) + value)
            this.encheresRepository.update(id,{priceCurrent : newPrice.valueOf()})
            .then(()=>resolve(newPrice))
            .catch((error)=>reject(error))
        })
    }
    async deleteAll(){
        return new Promise(async (resolve)=>{
            try{
                const ids = await this.encheresRepository.query("SELECT id FROM enchere").then((ids)=>{return ids})
                this.logger.debug(JSON.stringify(ids))
                this.encheresRepository.delete(ids)
                .then(()=>resolve("Encheres deleted"))
            }catch(error){
                resolve("Encheres not deleted")
            }

        })
    }

    async deleteEnchere(enchere: EnchereEntity) {
        this.encheresRepository.delete(enchere);
    }
}
