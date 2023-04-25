import { RoleEntity } from 'src/roles/role.entity/role.entity';
import { Entity, Column, PrimaryGeneratedColumn, JoinColumn, ManyToOne } from 'typeorm';

@Entity('user')
export class UserEntity {
    @PrimaryGeneratedColumn()
    id: number;
    
    @Column({length: 250})
    firstname: string;
        
    @Column({length: 250})
    lastname: string;

    @Column({length: 250, unique:true})
    email: string;

    @Column('text')
    password: string;

    @ManyToOne(role => RoleEntity, role => role.id)
    @JoinColumn({ name: "role" })
    role: RoleEntity;

    @Column({nullable:true})
    refreshtoken:string;
    
    @Column({nullable:true})
    refreshtokenexpires:string;

}