import { drizzle } from 'drizzle-orm/node-postgres';
import pg from 'pg';
import * as schema from './schema.js';
import dotenv from 'dotenv';

dotenv.config();

const pool = new pg.Pool({
  connectionString: process.env.DATABASE_URL || 'postgresql://new_user:hello123@localhost:5432/SupplyDb',
});

export const db = drizzle(pool, { schema });
export { schema };
