import { ObjetEntity } from './objet.entity/objet.entity';
import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CategoryEntity } from './category.entity/category.entity';


@Injectable()
export class ObjetsService {

    constructor(@InjectRepository(ObjetEntity) private objetsRepository: Repository<ObjetEntity>,
    @InjectRepository(CategoryEntity) private categoryRepository:Repository<CategoryEntity>) { }

    async getObjets(): Promise<ObjetEntity[]> {
        return await this.objetsRepository.find();
    }

    async getObjet(_id: number): Promise<ObjetEntity> {
        return await this.objetsRepository.findOneBy({ "idObject": _id });
    }

    async createObjet(Objet: ObjetEntity){
        return await this.objetsRepository.save(Objet);
    }

    async updateObjet(Objet: ObjetEntity) {
        return await this.objetsRepository.save(Objet)
    }

    async deleteObjet(Objet: ObjetEntity) {
        this.objetsRepository.delete(Objet);
    }
    async createCategory(category:CategoryEntity){
        return await this.categoryRepository.save(category)
    }
    async deleteCategory(categories:CategoryEntity[]){
        return await this.categoryRepository.remove(categories)
    }
    async getCategory(){
        return await this.categoryRepository.find()
    }
}

