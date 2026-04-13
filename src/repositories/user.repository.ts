import { pool } from '../../db.js'

export const findUserByEmail = async (email: string) => {
    const [rows]: any = await pool.promise().query(
        'SELECT * FROM users WHERE email = ?',
        [email]
    )
    return rows[0] ?? null
}

export const findUserById = async (id: string) => {
    const [rows]: any = await pool.promise().query(
        'SELECT * FROM users WHERE id = ?',
        [id]
    )
    return rows[0] ?? null
}

export const findAllUsers = async () => {
    const [rows]: any = await pool.promise().query('SELECT * FROM users')
    return rows
}

export const createUserInDb = async (username: string, email: string, password: string) => {
    const [result]: any = await pool.promise().execute(
        'INSERT INTO users (username, email, password) VALUES (?, ?, ?)',
        [username, email, password]
    )
    return { id: result.insertId, username, email }
}

export const updateUserInDb = async (id: string, data: any) => {
    await pool.promise().execute(
        'UPDATE users SET username = ?, email = ? WHERE id = ?',
        [data.username, data.email, id]
    )
    return { id, ...data }
}

export const deleteUserInDb = async (id: string) => {
    await pool.promise().execute('DELETE FROM users WHERE id = ?', [id])
}
