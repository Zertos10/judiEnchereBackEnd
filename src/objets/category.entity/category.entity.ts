import { Column, Entity, PrimaryGeneratedColumn } from "typeorm";
/**
 * CategoryEntity is the typeorm entity for the table category.
 */
@Entity('category')
export class CategoryEntity {
    @PrimaryGeneratedColumn()
    idCategory: number;
    @Column("varchar",{length: 45})
    nameCategory: string;
    @Column("text",{nullable: true})
    descriptionCategory: string;
}
