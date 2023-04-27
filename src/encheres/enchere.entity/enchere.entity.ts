
import { UserEntity } from 'src/users/user.entity/user.entity';
import { Entity, Column, PrimaryGeneratedColumn, ManyToMany, JoinTable, JoinColumn, OneToOne } from 'typeorm';
import { ObjetEntity } from 'src/objets/objet.entity/objet.entity';

@Entity('enchere')
export class EnchereEntity {
    @PrimaryGeneratedColumn('increment')
    id: number;

    @Column()
    dateStart: string;
        
    @Column({length: 250})
    time: string;

    @Column({length: 250})
    timeInitial: string;

    @Column('decimal', {precision: 9, scale: 2})
    priceCurrent: number;

    @ManyToMany(() => UserEntity)
    @JoinTable({
        name: 'enchere_users',
        joinColumn: { name: 'enchere_id', referencedColumnName: 'id' },
        inverseJoinColumn: { name: 'user_id', referencedColumnName: 'id' },
    })
    users: UserEntity[];

    @OneToOne(()=> ObjetEntity)
    @JoinColumn()
    objet: ObjetEntity;
    
}
