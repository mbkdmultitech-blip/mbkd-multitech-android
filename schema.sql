CREATE TABLE IF NOT EXISTS sourcing_requests (id TEXT PRIMARY KEY, reference TEXT NOT NULL UNIQUE, client_type TEXT NOT NULL, company TEXT NOT NULL, contact_name TEXT, phone TEXT NOT NULL, email TEXT, country_city TEXT NOT NULL, category TEXT NOT NULL, origin TEXT, product TEXT NOT NULL, quantity TEXT NOT NULL, budget TEXT, delivery_location TEXT NOT NULL, deadline TEXT, specifications TEXT, logistics TEXT, notes TEXT, status TEXT NOT NULL DEFAULT 'Nouvelle', assigned_to TEXT, admin_note TEXT, created_at TEXT NOT NULL, updated_at TEXT NOT NULL);
CREATE INDEX IF NOT EXISTS idx_sourcing_created ON sourcing_requests(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_sourcing_status ON sourcing_requests(status);

CREATE TABLE IF NOT EXISTS sourcing_messages (
  id TEXT PRIMARY KEY,
  request_id TEXT NOT NULL,
  sender TEXT NOT NULL CHECK(sender IN ('Client','MBKD')),
  message TEXT NOT NULL,
  created_at TEXT NOT NULL,
  FOREIGN KEY(request_id) REFERENCES sourcing_requests(id) ON DELETE CASCADE
);
CREATE INDEX IF NOT EXISTS idx_sourcing_messages_request ON sourcing_messages(request_id, created_at);
