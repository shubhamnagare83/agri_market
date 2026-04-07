-- Seed Script to generate 200+ realistic plants

DO $$
DECLARE
    v_seller_id uuid;
    v_cat_fruit uuid;
    v_cat_veg uuid;
    v_cat_flower uuid;
    v_cat_medicinal uuid;
    v_cat_seeds uuid;
    
    v_titles text[] := ARRAY['Apple Tree', 'Mango Sapling', 'Banana Plant', 'Guava Tree', 'Papaya Seedling', 'Orange Tree', 'Lemon Bush', 'Pomegranate Plant', 'Jackfruit Tree', 'Grapes Vine'];
    v_veg text[] := ARRAY['Tomato Plant', 'Potato Seeds', 'Onion Bulbs', 'Carrot Seeds', 'Spinach Pack', 'Cabbage Seedling', 'Cauliflower Plant', 'Brinjal Sapling', 'Chili Plant', 'Capsicum Bush'];
    v_flower text[] := ARRAY['Rose Plant', 'Marigold Pack', 'Jasmine Bush', 'Hibiscus Plant', 'Sunflower Seeds', 'Orchid Setup', 'Tulip Bulbs', 'Lotus Root', 'Daisy Pack', 'Lily Bulb'];
    v_med text[] := ARRAY['Aloe Vera', 'Tulsi', 'Mint', 'Neem Sapling', 'Ashwagandha', 'Lemon Grass', 'Ginger', 'Turmeric Plant'];
    v_seeds text[] := ARRAY['Wheat Seeds', 'Rice Paddy', 'Corn Seeds', 'Sunflower Seeds Pack', 'Mustard Seeds', 'Cotton Seeds', 'Soybean Seeds'];
    
    v_prefixes text[] := ARRAY['Hybrid', 'Organic', 'Dwarf', 'Premium', 'Heirloom', 'Imported', 'High-Yield', 'Native'];
    
    p_name text;
    p_prefix text;
    p text;
    counter integer := 1;
BEGIN
    -- Ensure we have a default seller
    SELECT id INTO v_seller_id FROM sellers LIMIT 1;
    IF v_seller_id IS NULL THEN
        -- Insert a dummy user and seller if none exist
        INSERT INTO users (phone_number, full_name, role) VALUES ('8888888888', 'Seed Master', 'seller') ON CONFLICT (phone_number) DO NOTHING;
        INSERT INTO sellers (user_id, nursery_name, address, city, state, pincode, verification_status) 
        VALUES (
            (SELECT id FROM users WHERE phone_number = '8888888888'), 
            'Green Earth Nursery', '123 Farm Rd', 'AgriCity', 'AgriState', '123456', 'approved'
        ) RETURNING id INTO v_seller_id;
    END IF;

    -- Get Category IDs
    SELECT id INTO v_cat_fruit FROM categories WHERE name = 'Fruit Plants' LIMIT 1;
    SELECT id INTO v_cat_veg FROM categories WHERE name = 'Vegetable Plants' LIMIT 1;
    SELECT id INTO v_cat_flower FROM categories WHERE name = 'Flower Plants' LIMIT 1;
    SELECT id INTO v_cat_medicinal FROM categories WHERE name = 'Medicinal Plants' LIMIT 1;
    SELECT id INTO v_cat_seeds FROM categories WHERE name = 'Seeds' LIMIT 1;

    -- Generate Fruits (8 * 10 = 80 items)
    FOREACH p_prefix IN ARRAY v_prefixes LOOP
        FOREACH p IN ARRAY v_titles LOOP
            INSERT INTO products (seller_id, category_id, name, description, price, stock_quantity, images, planting_instructions, precautions, light_requirement, water_requirement, average_rating, total_reviews)
            VALUES (
                v_seller_id, v_cat_fruit, p_prefix || ' ' || p,
                'High quality ' || lower(p_prefix) || ' ' || lower(p) || ' perfect for commercial farming and home gardens.',
                floor(random() * (1500 - 150 + 1) + 150),
                floor(random() * 500 + 10),
                '["https://images.pexels.com/photos/2881232/pexels-photo-2881232.jpeg?auto=compress&cs=tinysrgb&w=800"]'::jsonb,
                '1. Dig a hole twice the width of the root ball.\n2. Plant during early morning or late evening.\n3. Add 2kg of organic compost to the soil.',
                'Protect young saplings from frost. Use organic pesticides if required.',
                'Full Sun (6-8 hours daily)',
                'Deep watering twice a week'
            );
        END LOOP;
    END LOOP;

    -- Generate Veggies (8 * 10 = 80 items)
    FOREACH p_prefix IN ARRAY v_prefixes LOOP
        FOREACH p IN ARRAY v_veg LOOP
            INSERT INTO products (seller_id, category_id, name, description, price, stock_quantity, images, planting_instructions, precautions, light_requirement, water_requirement, average_rating, total_reviews)
            VALUES (
                v_seller_id, v_cat_veg, p_prefix || ' ' || p,
                'Fresh and healthy ' || lower(p_prefix) || ' ' || lower(p) || ' ready to plant.',
                floor(random() * (300 - 50 + 1) + 50),
                floor(random() * 1000 + 100),
                '["https://images.pexels.com/photos/1367243/pexels-photo-1367243.jpeg?auto=compress&cs=tinysrgb&w=800"]'::jsonb,
                '1. Sow seeds 1 inch deep in well-drained soil.\n2. Maintain spacing of at least 15 cm between plants.',
                'Do not overwater as it leads to root decay. Keep soil moist but not soggy.',
                'Partial to Full Sun',
                'Daily light watering initially'
            );
        END LOOP;
    END LOOP;

    -- Generate Flowers (8 * 10 = 80 items)
    FOREACH p_prefix IN ARRAY v_prefixes LOOP
        FOREACH p IN ARRAY v_flower LOOP
            INSERT INTO products (seller_id, category_id, name, description, price, stock_quantity, images, planting_instructions, precautions, light_requirement, water_requirement, average_rating, total_reviews)
            VALUES (
                v_seller_id, v_cat_flower, p_prefix || ' ' || p,
                'Beautiful ' || lower(p_prefix) || ' ' || lower(p) || ' to decorate your farm or garden export.',
                floor(random() * (500 - 100 + 1) + 100),
                floor(random() * 300 + 20),
                '["https://images.pexels.com/photos/1105019/pexels-photo-1105019.jpeg?auto=compress&cs=tinysrgb&w=800"]'::jsonb,
                '1. Use a mix of soil, coco peat, and compost.\n2. Ensure the pot or ground has excellent drainage.',
                'Look out for aphids during spring. Prune dead leaves regularly.',
                'Morning Sunlight (4-6 Hours)',
                'Water every alternate day'
            );
        END LOOP;
    END LOOP;

    -- Generate Medicinal & Seeds (8 * 15 = 120 items)
    FOREACH p_prefix IN ARRAY v_prefixes LOOP
        FOREACH p IN ARRAY v_med || v_seeds LOOP
            INSERT INTO products (seller_id, category_id, name, description, price, stock_quantity, images, planting_instructions, precautions, light_requirement, water_requirement, average_rating, total_reviews)
            VALUES (
                v_seller_id, COALESCE(v_cat_medicinal, v_cat_seeds), p_prefix || ' ' || p,
                'Pure, unadulterated ' || lower(p_prefix) || ' ' || lower(p) || ' for commercial agriculture.',
                floor(random() * (800 - 50 + 1) + 50),
                floor(random() * 2000 + 50),
                '["https://images.pexels.com/photos/2165688/pexels-photo-2165688.jpeg?auto=compress&cs=tinysrgb&w=800"]'::jsonb,
                '1. Prepare the land properly before broadcasting or sowing.\n2. Use appropriate fertilizers for initial boost.',
                'Use seed treatment chemicals before sowing to prevent soil-borne diseases.',
                'Full Sun',
                'As required by the specific crop variety'
            );
        END LOOP;
    END LOOP;

END $$;
