import { neon } from "@neondatabase/serverless";
import dotenv from "dotenv";

dotenv.config();

const { PGHOST, PGDATABASE, PGUSER, PGPASSWORD } = process.env;

//sql connection string for neon database
export const sql = neon(
`postgres://${PGUSER}:${PGPASSWORD}@${PGHOST}/${PGDATABASE}?sslmode=require`
)
// postgresql://neondb_owner:npg_eitJkI3QlOK5@ep-young-bonus-av8mgnta.c-11.us-east-1.aws.neon.tech/neondb?sslmode=require
