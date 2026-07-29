import prisma from "../lib/prisma.js"
import argon2 from "argon2"

export async function createUser(email, password) {
    const hash = await argon2.hash(password)
    const result = await prisma.user.create({
        data: {
            email,
            password: hash
        }
    })

    return result
}

//verifyUser