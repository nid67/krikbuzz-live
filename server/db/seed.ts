import { Pool } from 'pg';
import bcrypt from 'bcryptjs';

const connectionString = process.env.DATABASE_URL;
if (!connectionString) {
  throw new Error('DATABASE_URL is required to run seed.ts');
}

// Clear local fallback credentials only for development when env vars are missing.
const adminEmail = process.env.SEED_ADMIN_EMAIL ?? 'admin@krikbuzz.local';
const adminPassword = process.env.SEED_ADMIN_PASSWORD ?? 'admin-dev-password';
const fanEmail = process.env.SEED_FAN_EMAIL ?? 'fan@krikbuzz.local';
const fanPassword = process.env.SEED_FAN_PASSWORD ?? 'fan-dev-password';

const pool = new Pool({ connectionString });

async function seed() {
  const adminHash = await bcrypt.hash(adminPassword, 10);
  const fanHash = await bcrypt.hash(fanPassword, 10);

  await pool.query(
    `INSERT INTO matches (id, next_seq, cycle, innings, total_runs, wickets, legal_balls, status)
     VALUES ('demo', 1, 1, 1, 0, 0, 0, 'live')
     ON CONFLICT (id) DO NOTHING`
  );

  await pool.query(
    `INSERT INTO users (email, password_hash, display_name, role)
     VALUES ($1, $2, 'Demo Admin', 'admin')
     ON CONFLICT (email) DO NOTHING`,
    [adminEmail, adminHash]
  );

  await pool.query(
    `INSERT INTO users (email, password_hash, display_name, role)
     VALUES ($1, $2, 'Demo Fan', 'fan')
     ON CONFLICT (email) DO NOTHING`,
    [fanEmail, fanHash]
  );

  console.log('Seed completed (match: demo, users: admin & fan).');
}

seed()
  .catch((err) => {
    console.error('Seed failed:', err);
    process.exitCode = 1;
  })
  .finally(() => pool.end());
