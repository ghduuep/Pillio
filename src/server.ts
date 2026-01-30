import express from 'express';
import 'dotenv/config';
import { drizzle } from 'drizzle-orm/node-postgres';
import * as schema from './db/schema.js';

export const db = drizzle(process.env.DATABASE_URL!, { schema: schema, casing: 'snake_case' });

const app = express();
const PORT = 3333;

app.use(express.json());

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});