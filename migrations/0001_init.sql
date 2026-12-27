-- GiveBench 90 天可撤回只读公益筹款测算简报表及查询索引
CREATE TABLE IF NOT EXISTS givebench_shares (
  id TEXT PRIMARY KEY,
  owner_hash TEXT NOT NULL,
  token_hash TEXT NOT NULL UNIQUE,
  title TEXT NOT NULL,
  team_label TEXT NOT NULL,
  payload_json TEXT NOT NULL,
  created_at INTEGER NOT NULL,
  expires_at INTEGER NOT NULL,
  revoked_at INTEGER
);

CREATE INDEX IF NOT EXISTS idx_givebench_shares_owner_created ON givebench_shares (owner_hash, created_at DESC);
CREATE INDEX IF NOT EXISTS idx_givebench_shares_id_owner ON givebench_shares (id, owner_hash);
