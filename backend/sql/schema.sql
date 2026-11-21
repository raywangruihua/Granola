-- Your DDL statements go here;

DROP TABLE IF EXISTS users CASCADE;
CREATE TABLE users (
    id UUID UNIQUE PRIMARY KEY DEFAULT gen_random_uuid(),
    data jsonb
);
