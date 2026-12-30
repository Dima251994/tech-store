
-- =========================================
-- TechStore database schema
-- =========================================

-- 1. Users
CREATE TABLE IF NOT EXISTS public.users
(
    id serial PRIMARY KEY,
    email varchar(255) NOT NULL UNIQUE,
    password_hash text NOT NULL,
    role varchar(50) NOT NULL DEFAULT 'user',
    created_at timestamp with time zone NOT NULL DEFAULT now(),

    CONSTRAINT users_role_check
        CHECK (role IN ('user', 'admin'))
);

-- 2. Products
CREATE TABLE IF NOT EXISTS public.products
(
    id integer GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    name varchar(255) NOT NULL,
    price numeric(10,2) NOT NULL,
    description text NOT NULL DEFAULT '',
    category varchar(100) NOT NULL DEFAULT '',
    image text NOT NULL DEFAULT '',
    in_stock boolean NOT NULL DEFAULT true,
    stock_quantity integer NOT NULL DEFAULT 0,
    specifications jsonb
);

-- 3. Orders
CREATE TABLE IF NOT EXISTS public.orders
(
    id integer GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    full_name varchar(255) NOT NULL,
    phone varchar(30) NOT NULL,
    city varchar(100) NOT NULL,
    address text NOT NULL,
    payment_method varchar(20) NOT NULL,
    total numeric(10,2) NOT NULL,
    created_at timestamp without time zone NOT NULL DEFAULT CURRENT_TIMESTAMP,
    user_id integer,

    CONSTRAINT orders_user_id_fkey
        FOREIGN KEY (user_id)
        REFERENCES public.users (id)
        ON UPDATE NO ACTION
        ON DELETE NO ACTION
);

-- 4. Order items
CREATE TABLE IF NOT EXISTS public.order_items
(
    id integer GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    order_id integer NOT NULL,
    product_id integer NOT NULL,
    quantity integer NOT NULL,
    price numeric(10,2) NOT NULL,

    CONSTRAINT order_items_order_id_fkey
        FOREIGN KEY (order_id)
        REFERENCES public.orders (id)
        ON UPDATE NO ACTION
        ON DELETE NO ACTION,

    CONSTRAINT order_items_product_id_fkey
        FOREIGN KEY (product_id)
        REFERENCES public.products (id)
        ON UPDATE NO ACTION
        ON DELETE NO ACTION
);
