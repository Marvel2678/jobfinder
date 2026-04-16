import { drizzle } from "drizzle-orm/node-postgres";
import { Pool }    from "pg";
import { env } from "../../utils/getEnv.ts";
import * as schema from './schema/index.ts'

const pool = new Pool({
    connectionString: env.DATABASE_URL,
    max: 10,
    idleTimeoutMillis: 30_300,
    connectionTimeoutMillis: 2_000
})

export const db = drizzle(pool, {schema});

export async function testDBConnection(): Promise<void> {
    const client = await pool.connect();
    try{
        await client.query("SELECT 1");
    }finally{
        client.release();
    }
}