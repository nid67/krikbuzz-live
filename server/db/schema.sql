CREATE TABLE IF NOT EXISTS users (
  id BIGSERIAL PRIMARY KEY,
  email TEXT NOT NULL UNIQUE,
  password_hash TEXT NOT NULL,
  display_name TEXT NOT NULL,
  role TEXT NOT NULL DEFAULT 'fan',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  CONSTRAINT users_role_check CHECK (role IN ('fan', 'admin'))
);

CREATE TABLE IF NOT EXISTS matches (
  id TEXT PRIMARY KEY,
  next_seq BIGINT NOT NULL DEFAULT 1,
  cycle INT NOT NULL DEFAULT 1,
  innings INT NOT NULL DEFAULT 1,
  total_runs INT NOT NULL DEFAULT 0,
  wickets INT NOT NULL DEFAULT 0,
  legal_balls INT NOT NULL DEFAULT 0,
  status TEXT NOT NULL DEFAULT 'live',
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  CONSTRAINT matches_next_seq_check CHECK (next_seq >= 1),
  CONSTRAINT matches_cycle_check CHECK (cycle >= 1),
  CONSTRAINT matches_innings_check CHECK (innings IN (1, 2)),
  CONSTRAINT matches_wickets_check CHECK (wickets BETWEEN 0 AND 10),
  CONSTRAINT matches_legal_balls_check CHECK (legal_balls >= 0)
);

CREATE TABLE IF NOT EXISTS balls (
  id BIGSERIAL PRIMARY KEY,
  match_id TEXT NOT NULL REFERENCES matches(id) ON DELETE CASCADE,
  cycle INT NOT NULL,
  seq BIGINT NOT NULL,
  innings INT NOT NULL,
  over_number INT NOT NULL,
  ball_in_over INT NOT NULL,
  runs_off_bat INT NOT NULL DEFAULT 0,
  extra_runs INT NOT NULL DEFAULT 0,
  extra_type TEXT NOT NULL DEFAULT 'none',
  is_wicket BOOLEAN NOT NULL DEFAULT FALSE,
  commentary TEXT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  CONSTRAINT balls_extra_type_check CHECK (extra_type IN ('none', 'wide', 'no_ball', 'bye', 'leg_bye')),
  CONSTRAINT balls_match_seq_unique UNIQUE (match_id, seq)
);

CREATE TABLE IF NOT EXISTS predictions (
  id BIGSERIAL PRIMARY KEY,
  user_id BIGINT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  match_id TEXT NOT NULL REFERENCES matches(id) ON DELETE CASCADE,
  cycle INT NOT NULL,
  innings INT NOT NULL,
  over_number INT NOT NULL,
  bucket TEXT NOT NULL,
  points_awarded INT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  CONSTRAINT predictions_bucket_check CHECK (bucket IN ('0-5', '6-10', '11+')),
  CONSTRAINT predictions_user_match_cycle_innings_over_unique
    UNIQUE (user_id, match_id, cycle, innings, over_number)
);

CREATE TABLE IF NOT EXISTS chat_messages (
  id BIGSERIAL PRIMARY KEY,
  match_id TEXT NOT NULL REFERENCES matches(id) ON DELETE CASCADE,
  user_id BIGINT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  message TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
