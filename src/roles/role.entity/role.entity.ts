import { Entity, Column, PrimaryGeneratedColumn } from 'typeorm';

@Entity('role')
export class RoleEntity {

    @PrimaryGeneratedColumn()
    id: number;

    @Column({ length: 45 })
    name:string;
}
