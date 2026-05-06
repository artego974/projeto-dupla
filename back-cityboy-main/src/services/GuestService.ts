import { Like } from "typeorm";
import { Guest } from "../models/Guest";
import { AppDataSource } from "../config/data-source";
import { CheckIn } from "../models/CheckIn";


export class GuestService {
    private repo = AppDataSource.getRepository(Guest)

    async list(name?: string) {
        const user = await this.repo.find({
            where: name ? { name: Like(`%${name}%`) } : {},
            relations: ["checkin"]
        })
        if (!user) throw new Error("Usuario nao encontrado")
        return user
    }

    async create(data: any) {
        const exist = await this.repo.findOneBy({ email: data.email })
        if (exist) throw new Error("Usuario ja existe")

        const user = this.repo.create(data)
        return this.repo.save(user)
    }

    async update(id: any, data: any) {
        await this.repo.update(id, data)
        const user = await this.repo.findOne({
            where: { id },
            relations: ["checkin"]
        })
        return user
    }

    async delete(id:any){
        const user = await this.repo.delete(id,)
        return user
    }

    async dashboard() {
        const guest = await this.repo.find({
            relations: ["checkin"]
        })
        const total = guest.length
        const checked_in = guest.filter((g) => { g.checkin }).length
        const pendding = total - checked_in
        return { total, checked_in, pendding }
    }
}