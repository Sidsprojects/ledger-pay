import { Injectable } from "@nestjs/common";
import { drizzle, NodePgDatabase } from "drizzle-orm/node-postgres";
import { Pool } from "pg";
import * as schema from "./schema/index";

@Injectable()
export class DatabaseService {
    public readonly db: NodePgDatabase<typeof schema>;

    constructor() {
        
        const pool = new Pool({
            connectionString: process.env?.DATABASE_URL ?? '',
        });

        this.db = drizzle(pool ?? {}, { schema });
    }
}