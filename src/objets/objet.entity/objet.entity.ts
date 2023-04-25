import { Entity, Column, PrimaryGeneratedColumn } from 'typeorm';

@Entity('objet')
export class ObjetEntity {
@PrimaryGeneratedColumn()
id: number;

@Column({length: 100})
name: string;

@Column('longtext')
description: string;

@Column('longtext')
image: string;

@Column('decimal', {precision: 9, scale: 2})
priceInitial: number;

@Column({length: 100})
type: string;

}