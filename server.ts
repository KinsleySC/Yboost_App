import express, { Application, Request, Response } from 'express'
import { pool } from './db.js'
import userRouter from './src/routes/users.route.js'
 
const app: Application = express()
const PORT: number = 4000
 
app.use(express.json())
 
// Routes
app.use(userRouter)
 
// Page d'accueil
app.get('/', (req: Request, res: Response) => {
    res.send('Serveur Express opérationnel.')
})
 
app.listen(PORT, () => {
    console.log(`server running on localhost:${PORT}`)
})
