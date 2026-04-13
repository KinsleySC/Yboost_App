import { Router, Request, Response } from 'express'
import { createUser, getAllUsers, getUserById, updateUser, deleteUser } from '../src/controllers/user.controller.js'

const userRouter = Router()

userRouter.get('/users', getAllUsers)

userRouter.get('/users/:id', getUserById)

userRouter.post('/users', createUser)

userRouter.put('/users/:id', updateUser)

userRouter.delete('/users/:id', deleteUser)

export default userRouter
