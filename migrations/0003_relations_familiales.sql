-- Additive and repeatable. The existing bk_relations table is not altered.
CREATE TABLE IF NOT EXISTS bk_relation_types (
 code TEXT PRIMARY KEY, label TEXT NOT NULL, inverse_label TEXT NOT NULL
);
CREATE TABLE IF NOT EXISTS bk_relation_details (
 parent INTEGER NOT NULL, child INTEGER NOT NULL, kind TEXT NOT NULL,
 type TEXT NOT NULL DEFAULT '', nature TEXT NOT NULL DEFAULT '', date TEXT NOT NULL DEFAULT '', notes TEXT NOT NULL DEFAULT '', document_id TEXT REFERENCES bk_media(id),
 PRIMARY KEY(parent,child,kind),
 FOREIGN KEY(parent,child,kind) REFERENCES bk_relations(parent,child,kind) ON DELETE CASCADE
);
CREATE TABLE IF NOT EXISTS bk_family_links (
 id INTEGER PRIMARY KEY AUTOINCREMENT,
 person_a INTEGER NOT NULL REFERENCES bk_members(id), person_b INTEGER NOT NULL REFERENCES bk_members(id),
 type TEXT NOT NULL, nature TEXT NOT NULL DEFAULT '', date TEXT NOT NULL DEFAULT '', notes TEXT NOT NULL DEFAULT '', document_id TEXT REFERENCES bk_media(id),
 CHECK(person_a<>person_b), UNIQUE(person_a,person_b,type)
);
CREATE INDEX IF NOT EXISTS bk_family_links_b ON bk_family_links(person_b);
