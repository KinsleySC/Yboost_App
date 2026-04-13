import { findUserByEmail, findUserById, findAllUsers, createUserInDb, updateUserInDb, deleteUserInDb } from '../repositories/user.repository.js'

export const register = async (userToCreate: { username: string; email: string; password: string }) => {
    const existing = await findUserByEmail(userToCreate.email)
    if (existing) {
        throw new Error("Un utilisateur avec cet email existe déjà")
    }
    const user = await createUserInDb(userToCreate.username, userToCreate.email, userToCreate.password)
    console.log(`Nouvel utilisateur créé : ${userToCreate.email}`)
    return user
}

export const findAll = async () => {
    return await findAllUsers()
}

export const findById = async (id: string) => {
    return await findUserById(id)
}

export const update = async (id: string, data: any) => {
    return await updateUserInDb(id, data)
}

export const remove = async (id: string) => {
    return await deleteUserInDb(id)
}
