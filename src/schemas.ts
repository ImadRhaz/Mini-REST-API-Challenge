// src/schemas.ts
import { z } from 'zod';

export const patientSchema = z.object({
  name: z.string().min(2, { message: "Name must be at least 2 characters long" }),
  email: z.string().email({ message: "Invalid email address" }),
});

export const noteSchema = z.object({
  patientId: z.string(),
  summary: z.string().min(10, { message: "Summary must be at least 10 characters long" }),
});