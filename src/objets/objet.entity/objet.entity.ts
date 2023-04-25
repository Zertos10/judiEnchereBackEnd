import { Entity, Column, PrimaryGeneratedColumn, JoinColumn, ManyToOne } from 'typeorm';

@Entity()
export class ObjetEntity {
@PrimaryGeneratedColumn()
id: number;

@Column({length: 100})
name: string;

@Column('longtext')
description: string;

@Column('longtext')
image: string;

@Column('decimal', {precision: 6, scale: 2})
priceInitial: number;

@Column({length: 100})
type: string;

}