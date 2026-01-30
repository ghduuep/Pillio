import { eq } from "drizzle-orm";
import { CreateMedicationSchedule, MedicationSchedules, UpdateMedicationSchedule } from "../db/schema";
import { db } from "../server";

export async function createSchedule(data: CreateMedicationSchedule) {
    const newSchedule = await db.insert(MedicationSchedules).values(data).returning();
    return newSchedule;
}

export async function getScheduleById(id: string) {
    const schedule = await db.query.MedicationSchedules.findFirst({
        where: eq(MedicationSchedules.id, id),
    });

    if (!schedule) {
        throw new Error('Schedule not found');
    }
    return schedule;
}

export async function deleteSchedule(id: string) {
    const existingSchedule = await db.query.MedicationSchedules.findFirst({
        where: eq(MedicationSchedules.id, id),
    });

    if (!existingSchedule) {
        throw new Error('Schedule not found');
    }

    await db.delete(MedicationSchedules).where(eq(MedicationSchedules.id, id));
    return true;
}

export async function updateSchedule(id: string, data: UpdateMedicationSchedule) {
    const existingSchedule = await db.query.MedicationSchedules.findFirst({
        where: eq(MedicationSchedules.id, id),
    });

    if (!existingSchedule) {
        throw new Error('Schedule not found');
    }

    const updatedSchedule = await db.update(MedicationSchedules).set(data).where(eq(MedicationSchedules.id, id)).returning();
    
    return updatedSchedule;
}