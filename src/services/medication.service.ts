import { eq } from "drizzle-orm";
import { CreateMedication, Medications, UpdateMedication } from "../db/schema";
import { db } from "../server";

export async function createMedication(data: CreateMedication) {
    const newMedication = await db.insert(Medications).values(data).returning();
    return newMedication;
}

export async function getMedicationById(id: string) {
    const medication = await db.query.Medications.findFirst({
        where: eq(Medications.id, id),
    });

    if (!medication) {
        throw new Error('Medication not found');
    }
    return medication;
}

export async function deleteMedication(id: string) {
    const existingMedication = await db.query.Medications.findFirst({
        where: eq(Medications.id, id),
    });

    if (!existingMedication) {
        throw new Error('Medication not found');
    }

    await db.delete(Medications).where(eq(Medications.id, id));
    return true;
}

export async function updateMedication(id: string, data: UpdateMedication) {
    const existingMedication = await db.query.Medications.findFirst({
        where: eq(Medications.id, id),
    });

    if (!existingMedication) {
        throw new Error('Medication not found');
    }

    const updatedMedication = await db.update(Medications).set(data).where(eq(Medications.id, id)).returning();
    
    return updatedMedication;
}