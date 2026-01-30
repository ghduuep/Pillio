import { Request, Response } from 'express';
import { CreateUserSchema, UpdateUserSchema, LoginUserSchema } from '../db/schema';
import { createUser, getUserById, updateUser, deleteUser } from '../services/user.service';
import { ZodError } from 'zod';

export async function handleCreateUser(req: Request, res: Response) {
    try {
        const validatedData = CreateUserSchema.parse(req.body);
        const newUser = await createUser(validatedData);
        return res.status(201).json(newUser);
    } catch (error) {
        if (error instanceof ZodError) {
            return res.status(400).json({ error: error.message });
        }
        return res.status(500).json({ error: (error as Error).message });
    }
}

export async function handleGetUser(req: Request, res: Response) {
    try {
        const id = req.params.id as string;
        const user = await getUserById(id);
        return res.status(200).json(user);
    } catch (error) {
        return res.status(404).json({ error: (error as Error).message });
    }
}

export async function handleUpdateUser(req: Request, res: Response) {
    try {
        const id = req.params.id as string;
        const validatedData = UpdateUserSchema.parse(req.body);
        const updatedUser = await updateUser(id, validatedData);
        return res.status(200).json(updatedUser);
    } catch (error) {
        if (error instanceof ZodError) {
            return res.status(400).json({ error: error.message });
        }
        return res.status(404).json({ error: (error as Error).message });
    }
}

export async function handleDeleteUser(req: Request, res: Response) {
    try {
        const id = req.params.id as string;
        await deleteUser(id);
        return res.status(204).send();
    } catch (error) {
        return res.status(404).json({ error: (error as Error).message });
    }
}