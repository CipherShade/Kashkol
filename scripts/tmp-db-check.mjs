import { Client } from "pg";

const client = new Client({ connectionString: process.env.DIRECT_DATABASE_URL });
await client.connect();
try {
  const constraint = await client.query(
    "select pg_get_constraintdef(oid) as def from pg_constraint where conname = $1",
    ["report_export_type_check"],
  );
  console.log("report_export_type_check:", constraint.rows);
  const enums = await client.query(
    "select t.typname, e.enumlabel from pg_enum e join pg_type t on t.oid = e.enumtypid where t.typname in ($1,$2,$3) order by t.typname, e.enumsortorder",
    ["notification_type", "permission_resource", "payment_adjustment_kind"],
  );
  console.log("enums:", enums.rows);
} finally {
  await client.end();
}
