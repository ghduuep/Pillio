import { Request, Response } from 'express';
import { CreateMedicationSchema, UpdateMedicationSchema } from '../db/schema';
import { createMedication, getMedicationById, updateMedication, deleteMedication } from '../services/medication.service';
import { ZodError } from 'zod';

export async function handleCreateMedication(req: Request, res: Response) {
    try {
        const validatedData = CreateMedicationSchema.parse(req.body);
        const newMedication = await createMedication(validatedData);
        return res.status(201).json(newMedication);
    } catch (error) {
        if (error instanceof ZodError) {
            return res.status(400).json({ error: error.message });
        }
        return res.status(500).json({ error: (error as Error).message });
    }
}

export async function handleGetMedication(req: Request, res: Response) {
    try {
        const id = req.params.id as string;
        const medication = await getMedicationById(id);
        return res.status(200).json(medication);
    } catch (error) {
        return res.status(404).json({ error: (error as Error).message });
    }
}

export async function handleUpdateMedication(req: Request, res: Response) {
    try {
        const id = req.params.id as string;
        const validatedData = UpdateMedicationSchema.parse(req.body);
        const updatedMedication = await updateMedication(id, validatedData);
        return res.status(200).json(updatedMedication);
    } catch (error) {
        if (error instanceof ZodError) {
            return res.status(400).json({ error: error.message });
        }
        return res.status(404).json({ error: (error as Error).message });
    }
}

export async function handleDeleteMedication(req: Request, res: Response) {
    try {
        const id = req.params.id as string;
        await deleteMedication(id);
        return res.status(204).send();
    } catch (error) {
        return res.status(404).json({ error: (error as Error).message });
    }
}