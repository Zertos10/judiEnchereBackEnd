import { EnchereEntity } from 'src/encheres/enchere.entity/enchere.entity';
import { RoleEntity } from 'src/roles/role.entity/role.entity';
import { Entity, Column, PrimaryGeneratedColumn, JoinColumn, ManyToOne, ManyToMany, JoinTable } from 'typeorm';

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

    @ManyToMany(() => EnchereEntity)
    @JoinTable({
        name: 'enchere_users',
        joinColumn: { name: 'user_id', referencedColumnName: 'id' },
        inverseJoinColumn: { name: 'enchere_id', referencedColumnName: 'id' },
    })
    encheres: EnchereEntity[];

    @Column({nullable:true})
    refreshtoken:string;
    
    @Column({nullable:true})
    refreshtokenexpires:string;

}