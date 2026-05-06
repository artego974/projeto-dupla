import express from 'express'
import * as dotenv from 'dotenv'
import cors from 'cors'
import { AppDataSource } from './config/data-source'
import routes from './routes'

dotenv.config()
const app = express()
app.use(express.json())
app.use(cors())

const port = process.env.PORT

AppDataSource.initialize().then(() => {
    console.log("banco bombando")

    app.use(routes)
    
    app.listen(port, () => {
        console.log(`servidor rodando na porta ${port}`)
    })
})