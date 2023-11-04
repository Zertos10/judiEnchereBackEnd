import { Column, Entity, PrimaryGeneratedColumn } from "typeorm";

@Entity('pref-user')
export class PrefUserEntity {
    @PrimaryGeneratedColumn()
    idPrefUser: number;
    @Column("boolean",{default: false})
    darkModePrefUser: boolean;
    @Column("boolean",{default: false})
    acceptTOSPrefUser: boolean;
}
