import { Injectable } from '@nestjs/common';
import { RoleEntity } from './role.entity/role.entity';
import { Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';

@Injectable()
export class RolesService {

    constructor(@InjectRepository(RoleEntity) private RoleEntitysRepository: Repository<RoleEntity>) { }

    async getRoles(): Promise<RoleEntity[]> {
        return await this.RoleEntitysRepository.find();
    }

    async getRole(_id: number): Promise<RoleEntity> {
        return await this.RoleEntitysRepository.findOneBy({ "id": _id });
    }

    async createRole(role: RoleEntity){
        return await this.RoleEntitysRepository.save(role);
    }

    async updateRole(param: number, role: RoleEntity) {
        this.RoleEntitysRepository.update(param, role)
    }

    async deleteRole(role: RoleEntity) {
        this.RoleEntitysRepository.delete(role);
    }
}
