import { EnchereEntity } from 'src/encheres/enchere.entity/enchere.entity';
import { PaymentEntity } from 'src/payments/payment.entity/payment.entity';
import { RoleEntity } from 'src/roles/role.entity/role.entity';
import { Entity, Column, PrimaryGeneratedColumn, JoinColumn, ManyToOne, ManyToMany, JoinTable, OneToOne } from 'typeorm';
import { PrefUserEntity } from '../pref-user.entity/pref-user.entity';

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
    /**
     *  OneToOne relation with Payment.
     */
    @OneToOne(() => PaymentEntity,{cascade:true,onUpdate:"CASCADE",onDelete:"CASCADE",eager:true})
    @JoinColumn({ name: "idPayment" })
    payment: PaymentEntity;
    /**
     * OneToOne relation with PrefUserEntity.
     */
    @OneToOne(()=> PrefUserEntity, prefuser => prefuser.idPrefUser,{cascade:true,onUpdate:"CASCADE",onDelete:"CASCADE",eager:true})
    @JoinColumn({name: "idPrefUser"})
    prefuser: PrefUserEntity;

    @Column({nullable:true})
    refreshtoken:string;
    
    @Column({nullable:true})
    refreshtokenexpires:string;

}