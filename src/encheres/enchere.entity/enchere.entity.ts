
import { Entity, Column, PrimaryGeneratedColumn } from 'typeorm';

@Entity('enchere')
export class EnchereEntity {
    @PrimaryGeneratedColumn()
    id: number;

    @Column()
    dateStart: string;
        
    @Column({length: 250})
    time: string;

    @Column({length: 250})
    timeInitial: string;

    @Column('decimal', {precision: 9, scale: 2})
    priceCurrent: number;

}
