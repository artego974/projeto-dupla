import { Column, Entity, OneToMany, PrimaryGeneratedColumn } from "typeorm";
import { CheckIn } from "./CheckIn";

@Entity('guests')
export class Guest {
    @PrimaryGeneratedColumn()
    id: number

    @Column({nullable: false, length: 255}) 
    name: string

    @Column({nullable: false, unique: true, length: 255})
    email: string

    @Column({nullable: false, unique: true, length: 11})
    cpf: string

    @Column({nullable: false, length: 11})
    phone: string

    @Column({nullable: false})
    table_number: number

    @OneToMany(() => CheckIn, (checkin) => checkin.guest) 
    checkin: CheckIn
} 