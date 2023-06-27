import { UserEntity } from 'src/users/user.entity/user.entity';
import { Entity, Column, PrimaryGeneratedColumn, ManyToOne, JoinColumn, ManyToMany, JoinTable } from 'typeorm';
import { CategoryEntity } from '../category.entity/category.entity';
import { EnchereEntity } from 'src/encheres/enchere.entity/enchere.entity';

@Entity('objet')
export class ObjetEntity {
@PrimaryGeneratedColumn()
idObject: number;

@Column({length: 100})
name: string;

@Column('longtext')
description: string;

@Column('longtext')
image: string;

@Column('decimal', {precision: 9, scale: 2})
startingPrice: number;

@Column({length: 100})
type: string;

//Seller of the object
@ManyToOne(() => UserEntity, user => user.id)
@JoinColumn({ name: "idUser" })
user: UserEntity;

//Category of the object
@ManyToOne(() => CategoryEntity, category => category.idCategory)
@JoinColumn({ name: "idCategory" })
category: CategoryEntity;

@ManyToMany(() => EnchereEntity, enchere => enchere.id)
enchere: EnchereEntity[];
}