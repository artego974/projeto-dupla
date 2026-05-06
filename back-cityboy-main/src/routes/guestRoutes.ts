import { Router } from "express";
import { GuestController } from "../controllers/GuestController";

const routes = Router()
const controller = new GuestController()

routes.get("/list",controller.list.bind(controller))
routes.post('/create',controller.create.bind(controller))
routes.put('/update/:id',controller.update.bind(controller))

routes.get("/dashboard",controller.dashboard.bind(controller))

export default routes