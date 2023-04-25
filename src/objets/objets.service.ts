import { ObjetEntity } from './objet.entity/objet.entity';
import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';


@Injectable()
export class ObjetsService {

    constructor(@InjectRepository(ObjetEntity) private objetsRepository: Repository<ObjetEntity>) { }

    async getObjets(): Promise<ObjetEntity[]> {
        return await this.objetsRepository.find();
    }

    async getObjet(_id: number): Promise<ObjetEntity> {
        return await this.objetsRepository.findOneBy({ "id": _id });
    }

    async createObjet(Objet: ObjetEntity){
        return await this.objetsRepository.save(Objet);
    }

    async updateObjet(Objet: ObjetEntity) {
        this.objetsRepository.save(Objet)
    }

    async deleteObjet(Objet: ObjetEntity) {
        this.objetsRepository.delete(Objet);
    }
}

