-- Your DDL statements go here;

DROP TABLE IF EXISTS user CASCADE;
CREATE TABLE user (
    id UUID UNIQUE PRIMARY KEY DEFAULT gen_random_uuid(),
    data jsonb
);
