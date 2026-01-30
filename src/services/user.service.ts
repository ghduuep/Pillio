import { eq } from "drizzle-orm";
import { CreateUser, UpdateUser, Users } from "../db/schema";
import { db } from "../server";
import bcrypt from 'bcrypt';

export async function createUser(data: CreateUser) {
    const existingUser = await db.query.Users.findFirst({
        where: eq(Users.email, data.email),
    })

    if (existingUser) {
        throw new Error('User with this email already exists');
    }

    const hashedPassword = await bcrypt.hash(data.password, 10);

    const newUser = await db.insert(Users).values({ ...data, passwordHash: hashedPassword }).returning();
    return newUser;
}

export async function getUserById(id: string) {
    const user = await db.query.Users.findFirst({
        where: eq(Users.id, id),
    });

    if (!user) {
        throw new Error('User not found');
    }
    return user;
}

export async function deleteUser(id: string) {
    const existingUser = await db.query.Users.findFirst({
        where: eq(Users.id, id),
    });

    if (!existingUser) {
        throw new Error('User not found');
    }

    await db.delete(Users).where(eq(Users.id, id));
    return true;
}

export async function updateUser(id: string, data: UpdateUser) {
    const existingUser = await db.query.Users.findFirst({
        where: eq(Users.id, id),
    });

    if (!existingUser) {
        throw new Error('User not found');
    }

    let updatedData: any = { ...data };

    if (data.password) {
        const hashedPassword = await bcrypt.hash(data.password, 10);
        updatedData.passwordHash = hashedPassword;
    }

    const updatedUser = await db.update(Users).set(updatedData).where(eq(Users.id, id)).returning();
    
    return updatedUser;
}