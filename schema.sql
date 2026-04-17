CREATE TABLE IF NOT EXISTS EconIndicators (
    id SERIAL PRIMARY KEY,
    date DATE NOT NULL,
    gdp_value FLOAT NOT NULL,
    unemployment_rate FLOAT,
    inflation_rate FLOAT,
    consumer_confidence FLOAT
);