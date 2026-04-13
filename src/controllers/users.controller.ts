import { Request, Response } from 'express'
import { register, findAll, findById, update, remove } from '../services/users.services.js'

export const createUser = async (req: Request, res: Response) => {
    const { username, email, password } = req.body
 
    if (!username || typeof username !== 'string' || username.length < 3 || username.length > 20) {
        return res.status(400).json({ error: "Username invalide (3 à 20 caractères)" })
    }
    if (!email || typeof email !== 'string' || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        return res.status(400).json({ error: "Email invalide" })
    }
    if (!password || typeof password !== 'string' || password.length < 6 || password.length > 20) {
        return res.status(400).json({ error: "Password invalide (6 à 20 caractères)" })
    }
 
    const result = await register({ username, email, password })
    return res.status(201).json(result)
}

export const getAllUsers = async (req: Request, res: Response) => {
    const users = await findAll()
    return res.status(200).json(users)
}

export const getUserById = async (req: Request, res: Response) => {
    const id = req.params.id
    const user = await findById(id)
    if (!user) return res.status(404).json({ error: "User non trouvé" })
    return res.status(200).json(user)
}

export const updateUser = async (req: Request, res: Response) => {
    const id = req.params.id
    const data = req.body
    const updated = await update(id, data)
    return res.status(200).json(updated)
}

export const deleteUser = async (req: Request, res: Response) => {
    const id = req.params.id
    await remove(id)
    return res.status(200).json({ message: "User supprimé" })
}
