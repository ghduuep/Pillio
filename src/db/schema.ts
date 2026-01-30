import { pgTable, uuid, varchar, integer, timestamp, boolean } from 'drizzle-orm/pg-core';
import z from 'zod';

export const Users = pgTable('users', {
    id: uuid('id').primaryKey().defaultRandom(),
    name: varchar('name', { length: 100 }).notNull(),
    email: varchar('email', { length: 100 }).notNull().unique(),
    passwordHash: varchar('password_hash', { length: 255 }).notNull(),
});

export const CreateUserSchema = z.object({
    name: z.string().min(1).max(100),
    email: z.email().max(100),
    password: z.string().min(6).max(100),
});

export const LoginUserSchema = z.object({
    email: z.email().max(100),
    password: z.string().min(6).max(100),
});

export const UpdateUserSchema = z.object({
    name: z.string().min(1).max(100).optional(),
    email: z.email().max(100).optional(),
    password: z.string().min(6).max(100).optional(),
});

export const ResponseUserSchema = z.object({
    id: z.uuid(),
    name: z.string(),
    email: z.email(),
});

export const Medications = pgTable('medications', {
    id: uuid('id').primaryKey().defaultRandom(),
    name: varchar('name', { length: 100 }).notNull(),
    dosage: varchar('dosage', { length: 50 }).notNull(),
    quantity: integer('quantity').notNull(),
    userId: uuid('user_id').notNull().references(() => Users.id),
});

export const CreateMedicationSchema = z.object({
    name: z.string().min(1).max(100),
    dosage: z.string().min(1).max(50),
    quantity: z.number().int().min(1),
    userId: z.uuid(),
});

export const UpdateMedicationSchema = z.object({
    name: z.string().min(1).max(100).optional(),
    dosage: z.string().min(1).max(50).optional(),
    quantity: z.number().int().min(1).optional(),
});

export const ResponseMedicationSchema = z.object({
    id: z.uuid(),
    name: z.string(),
    dosage: z.string(),
    quantity: z.number().int(),
    userId: z.uuid(),
});

export const MedicationSchedules = pgTable('medication_schedules', {
    id: uuid('id').primaryKey().defaultRandom(),
    medicationId: uuid('medication_id').notNull().references(() => Medications.id),
    scheduledTime: timestamp('scheduled_time').notNull(),
    taken: boolean('taken').default(false),
});

export const CreateMedicationScheduleSchema = z.object({
    medicationId: z.uuid(),
    scheduledTime: z.date(),
});

export const UpdateMedicationScheduleSchema = z.object({
    scheduledTime: z.date().optional(),
    taken: z.boolean().optional(),
});

export const ResponseMedicationScheduleSchema = z.object({
    id: z.uuid(),
    medicationId: z.uuid(),
    scheduledTime: z.date(),
    taken: z.boolean(),
});

export type User = z.infer<typeof ResponseUserSchema>;
export type CreateUser = z.infer<typeof CreateUserSchema>;
export type UpdateUser = z.infer<typeof UpdateUserSchema>;
export type LoginUser = z.infer<typeof LoginUserSchema>;

export type Medication = z.infer<typeof ResponseMedicationSchema>;
export type CreateMedication = z.infer<typeof CreateMedicationSchema>;
export type UpdateMedication = z.infer<typeof UpdateMedicationSchema>;

export type MedicationSchedule = z.infer<typeof ResponseMedicationScheduleSchema>;
export type CreateMedicationSchedule = z.infer<typeof CreateMedicationScheduleSchema>;
export type UpdateMedicationSchedule = z.infer<typeof UpdateMedicationScheduleSchema>;  