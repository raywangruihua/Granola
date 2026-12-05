-- Comment required for coverage in test/db.js

DROP TABLE IF EXISTS "post" CASCADE;
DROP TABLE IF EXISTS "group" CASCADE;
DROP TABLE IF EXISTS "user" CASCADE;

CREATE TABLE "user" (
    id UUID UNIQUE PRIMARY KEY DEFAULT gen_random_uuid(),
    data jsonb
);

CREATE TABLE "group" (
    id UUID UNIQUE PRIMARY KEY DEFAULT gen_random_uuid(),
    "user" UUID REFERENCES "user"(id),
    data jsonb
);

CREATE TABLE "post" (
    id UUID UNIQUE PRIMARY KEY DEFAULT gen_random_uuid(),
    "user" UUID REFERENCES "user"(id),
    "group" UUID REFERENCES "group"(id),
    data jsonb
);
