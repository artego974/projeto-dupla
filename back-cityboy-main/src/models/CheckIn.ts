import { Column, Entity, JoinColumn, ManyToOne, OneToOne, PrimaryGeneratedColumn } from "typeorm";
import { User } from "./User";
import { Guest } from "./Guest";

@Entity('checkin')
export class CheckIn {
    @PrimaryGeneratedColumn()
    id: number

    @OneToOne(() => Guest, (guest) => guest.checkin)
    @JoinColumn()
    guest: Guest


    @ManyToOne(() => User, (user) => user.checkin)
    @JoinColumn()
    user: User
}