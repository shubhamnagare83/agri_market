ALTER TABLE products ADD COLUMN IF NOT EXISTS planting_instructions text;
ALTER TABLE products ADD COLUMN IF NOT EXISTS precautions text;
ALTER TABLE products ADD COLUMN IF NOT EXISTS light_requirement text;
ALTER TABLE products ADD COLUMN IF NOT EXISTS water_requirement text;
