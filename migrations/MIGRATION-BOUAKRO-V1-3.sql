-- Migration additive : ne supprime ni ne modifie les données existantes.
CREATE TABLE IF NOT EXISTS bk_family_branches (
 id INTEGER PRIMARY KEY AUTOINCREMENT, family_id INTEGER NOT NULL REFERENCES bk_families(id), name TEXT NOT NULL, reference TEXT DEFAULT '', ancestor_id INTEGER REFERENCES bk_members(id), responsible_id INTEGER REFERENCES bk_members(id), history TEXT DEFAULT '', UNIQUE(family_id,name)
);
CREATE TABLE IF NOT EXISTS bk_member_details (
 member_id INTEGER PRIMARY KEY REFERENCES bk_members(id), branch_id INTEGER REFERENCES bk_family_branches(id), data TEXT NOT NULL DEFAULT '{}'
);
CREATE TABLE IF NOT EXISTS bk_family_entries (
 id INTEGER PRIMARY KEY AUTOINCREMENT, family_id INTEGER NOT NULL REFERENCES bk_families(id), member_id INTEGER REFERENCES bk_members(id), branch_id INTEGER REFERENCES bk_family_branches(id), kind TEXT NOT NULL CHECK(kind IN ('fait','evenement','temoignage','archive')), title TEXT NOT NULL, date TEXT DEFAULT '', category TEXT DEFAULT '', location TEXT DEFAULT '', description TEXT DEFAULT '', data TEXT NOT NULL DEFAULT '{}', shared INTEGER NOT NULL DEFAULT 0, archived INTEGER NOT NULL DEFAULT 0, created TEXT DEFAULT CURRENT_TIMESTAMP
);
CREATE INDEX IF NOT EXISTS bk_family_entries_idx ON bk_family_entries(family_id,kind,archived);
CREATE TABLE IF NOT EXISTS bk_family_media (
 media_id TEXT PRIMARY KEY REFERENCES bk_media(id), family_id INTEGER NOT NULL REFERENCES bk_families(id), entry_id INTEGER REFERENCES bk_family_entries(id), branch_id INTEGER REFERENCES bk_family_branches(id), album TEXT DEFAULT '', date TEXT DEFAULT '', location TEXT DEFAULT '', description TEXT DEFAULT '', persons TEXT DEFAULT '', archived INTEGER NOT NULL DEFAULT 0
);
CREATE TABLE IF NOT EXISTS bk_family_access (
 member_id INTEGER PRIMARY KEY REFERENCES bk_members(id), family_id INTEGER NOT NULL REFERENCES bk_families(id), role TEXT NOT NULL CHECK(role IN ('administrateur','contributeur','lecteur'))
);
CREATE TABLE IF NOT EXISTS bk_family_submissions (
 id INTEGER PRIMARY KEY AUTOINCREMENT, family_id INTEGER NOT NULL REFERENCES bk_families(id), author_id INTEGER NOT NULL REFERENCES bk_members(id), title TEXT NOT NULL, description TEXT NOT NULL, status TEXT NOT NULL DEFAULT 'pending' CHECK(status IN ('pending','approved','refused')), created TEXT DEFAULT CURRENT_TIMESTAMP
);
