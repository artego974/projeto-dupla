import { Request, Response } from "express";
import { AuthService } from "../services/AuthService";
import { generateToken } from "../utils/jwt";

export class AuthController {
    private service = new AuthService()

    async login(req: Request, res: Response) {
        try {
            const { email, password } = req.body

            const user = await this.service.login(email, password)

            const token = generateToken({
                id: user.id,
                role: user.role,
                email: user.email
            })

            const safe = { ...user }
            delete (safe as any).password

            return res.status(201).json({user: safe, token})
        } catch (e: any) {
            return res.status(400).json({
                sucess: false,
                message: e.message
            })
        }

    }
}