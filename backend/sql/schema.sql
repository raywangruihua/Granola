-- Your DDL statements go here;

DROP TABLE IF EXISTS users CASCADE;
CREATE TABLE users (
    id UUID UNIQUE PRIMARY KEY DEFAULT gen_random_uuid(),
    data jsonb
);

DROP TABLE IF EXISTS posts CASCADE;
CREATE TABLE posts (
    id UUID UNIQUE PRIMARY KEY DEFAULT gen_random_uuid(),
    users UUID REFERENCES users(id),
    data jsonb
);
