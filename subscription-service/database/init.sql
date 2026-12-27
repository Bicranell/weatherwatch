CREATE TABLE
    IF NOT EXISTS favorites (
        id SERIAL PRIMARY KEY,
        user_id INTEGER NOT NULL,
        location_key TEXT NOT NULL,
        name TEXT NOT NULL,
        latitude DOUBLE PRECISION NOT NULL,
        longitude DOUBLE PRECISION NOT NULL,
        UNIQUE (user_id, location_key)
    );

CREATE TABLE
    IF NOT EXISTS subscriptions (
        id SERIAL PRIMARY KEY,
        user_id INTEGER NOT NULL,
        location_key TEXT NOT NULL,
        name TEXT NOT NULL,
        UNIQUE (user_id, location_key)
    );

CREATE TABLE
    IF NOT EXISTS notifications (
        id SERIAL PRIMARY KEY,
        user_id INTEGER NOT NULL,
        message TEXT NOT NULL,
        created_at TIMESTAMPTZ DEFAULT now ()
    );