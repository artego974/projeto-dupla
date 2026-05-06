import { Column, Entity, OneToMany, PrimaryGeneratedColumn } from "typeorm";
import { nullable } from "zod";
import { CheckIn } from "./CheckIn";

@Entity('users')
export class User {
    @PrimaryGeneratedColumn()
    id: number

    @Column({nullable: false, length: 255}) 
    name: string

    @Column({nullable: false, unique: true, length: 255})
    email: string

    @Column({nullable: false, unique: true, length: 255})
    cpf: string

    @Column({nullable: false, length: 255}) 
    password: string

    @Column({nullable: false, length: 255}) 
    role: 'admin' | 'recepcionista'

    @OneToMany(() => CheckIn, (checkin) => checkin.user) 
    checkin: CheckIn[]
} 