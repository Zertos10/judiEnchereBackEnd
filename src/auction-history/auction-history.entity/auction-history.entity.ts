import { EnchereEntity } from "src/encheres/enchere.entity/enchere.entity";
import { ObjetEntity } from "src/objets/objet.entity/objet.entity";
import { UserEntity } from "src/users/user.entity/user.entity";
import { Column, Entity, JoinColumn,  ManyToOne, PrimaryGeneratedColumn } from "typeorm";
/**
 * AuctionHistoryEntity is the typeorm entity for the table auction_history.
 */
@Entity('auction_history')
export class AuctionHistoryEntity {
    @PrimaryGeneratedColumn()
    idAuctionHistory: number;
    // bid made by the user
    @Column("float", { precision: 9, scale: 2 })
    amountAuctionHistory: number;
    @Column("enum",{enum :["FIRST","BID","LAST"]})
    statusAuctionHistory: string
    @Column("datetime")
    dateAddAuctionHistory: Date;
    /**
     * ManyToOne relation with EnchereEntity.
     */
    @ManyToOne(() => EnchereEntity, enchere => enchere.id)
    @JoinColumn({ name: "idEnchere" })
    enchere: EnchereEntity;
    /**
     * ManyToOne relation with ObjetEntity.
     */
    @ManyToOne(() => ObjetEntity, objet => objet.idObject)
    @JoinColumn({ name: "idObject" })
    objet: ObjetEntity;
    /**
     * ManyToOne relation with UserEntity.
     */
    @ManyToOne(() => UserEntity, user => user.id)
    @JoinColumn({ name: "idUser" })
    user: UserEntity;
}
