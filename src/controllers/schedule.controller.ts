import { Request, Response } from 'express';
import { CreateMedicationScheduleSchema, UpdateMedicationScheduleSchema } from '../db/schema';
import { createSchedule, getScheduleById, updateSchedule, deleteSchedule } from '../services/schedule.service';
import { ZodError } from 'zod';

export async function handleCreateSchedule(req: Request, res: Response) {
    try {
        const validatedData = CreateMedicationScheduleSchema.parse(req.body);
        const newSchedule = await createSchedule(validatedData);
        return res.status(201).json(newSchedule);
    } catch (error) {
        if (error instanceof ZodError) {
            return res.status(400).json({ error: error.message });
        }
        return res.status(500).json({ error: (error as Error).message });
    }
}

export async function handleGetSchedule(req: Request, res: Response) {
    try {
        const id = req.params.id as string;
        const schedule = await getScheduleById(id);
        return res.status(200).json(schedule);
    } catch (error) {
        return res.status(404).json({ error: (error as Error).message });
    }
}

export async function handleUpdateSchedule(req: Request, res: Response) {
    try {
        const id = req.params.id as string;
        const validatedData = UpdateMedicationScheduleSchema.parse(req.body);
        const updatedSchedule = await updateSchedule(id, validatedData);
        return res.status(200).json(updatedSchedule);
    } catch (error) {
        if (error instanceof ZodError) {
            return res.status(400).json({ error: error.message });
        }
        return res.status(404).json({ error: (error as Error).message });
    }
}

export async function handleDeleteSchedule(req: Request, res: Response) {
    try {
        const id = req.params.id as string;
        await deleteSchedule(id);
        return res.status(204).send();
    } catch (error) {
        return res.status(404).json({ error: (error as Error).message });
    }
}