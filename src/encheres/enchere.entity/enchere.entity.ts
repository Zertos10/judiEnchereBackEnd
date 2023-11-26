
import { ObjetEntity } from 'src/objets/objet.entity/objet.entity';
import { UserEntity } from 'src/users/user.entity/user.entity';
import { Entity, Column, PrimaryGeneratedColumn, ManyToMany, JoinTable, JoinColumn, OneToOne, ManyToOne } from 'typeorm';
/**
 * EnchereEntity is the typeorm entity for the table enchere.
 */
@Entity('enchere')
export class EnchereEntity {
    @PrimaryGeneratedColumn('increment')
    id: number;

    @Column()
    dateStart: string;

    @Column('int')
    initialTime: string;

    @Column('decimal', {precision: 9, scale: 2})
    priceCurrent: number;

    //Last bidder
    @ManyToOne(() => UserEntity, user => user.id)
    @JoinColumn({ name: "idUser" })
    user: UserEntity;
    @ManyToMany(() => ObjetEntity, objet => objet.idObject)
    @JoinTable()
    objets: ObjetEntity[];
}
