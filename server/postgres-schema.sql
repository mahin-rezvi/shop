CREATE TABLE IF NOT EXISTS dealhaven_values (
  key text PRIMARY KEY,
  value text NOT NULL,
  expires_at timestamptz
);

CREATE TABLE IF NOT EXISTS dealhaven_sets (
  key text NOT NULL,
  member text NOT NULL,
  PRIMARY KEY (key, member)
);

CREATE TABLE IF NOT EXISTS dealhaven_lists (
  sequence bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  key text NOT NULL,
  value text NOT NULL
);

CREATE INDEX IF NOT EXISTS dealhaven_lists_key_sequence
  ON dealhaven_lists (key, sequence DESC);
