# 🎄 Christmas Cake Distribution

A web app for managing Christmas cake orders, built for **Mother Teresa Parish**. Record who ordered what, track payments, and generate PDF bills, unit by unit.

## Features

- **Order entry:** buyer name, unit, 400 g and 800 g quantities, payment status and a live price total
- **Order management:** search, filter by unit or payment status, edit, delete and mark as paid
- **Summary dashboard:** total, paid and pending amounts, cakes sold by size, and a unit-wise breakdown
- **PDF bills:** one bill per order, or all bills at once (optionally for a single unit)
- **Excel export:** download the filtered order list
- **Price history:** each order stores the cake prices used when it was created
- **Login protection:** HTTP Basic Auth on the app and its API

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | Next.js 16 (App Router), React 19 |
| Styling | Tailwind CSS 4 |
| Database | MySQL (via `mysql2`) |
| Tables and export | DataTables, JSZip |
| PDF generation | pdf-lib |
| Containers | Docker, Docker Compose |

## Quick Start (Docker)

You only need [Docker](https://docs.docker.com/get-docker/) with Compose.

```bash
git clone https://github.com/nikhil123-cyber/cake-sales.git
cd cake-sales
docker compose up --build
```

Open <http://localhost:3000> and log in with `admin` / `practice123`.

The database tables, cake prices and sample units are created from `db/init.sql` on the first run.

> ⚠️ The passwords in `compose.yaml` are for local practice only. Change them before deploying anywhere public.

## Run Without Docker

**Requirements:** Node.js 22 and a MySQL database.

1. Install dependencies:

   ```bash
   npm install
   ```

2. Create the database and load the schema:

   ```bash
   mysql -u root -p -e "CREATE DATABASE cakesales"
   mysql -u root -p cakesales < db/init.sql
   ```

3. Create a `.env.local` file in the project root:

   ```env
   DB_HOST=localhost
   DB_PORT=3306
   DB_USER=root
   DB_PASSWORD=your_db_password
   DB_NAME=cakesales
   DB_SSL=false

   APP_USER=admin
   APP_PASSWORD=choose_a_strong_password
   ```

4. Start the development server:

   ```bash
   npm run dev
   ```

## Environment Variables

| Variable | Description |
|---|---|
| `DB_HOST` | Database host |
| `DB_PORT` | Database port (defaults to `4000`; MySQL usually uses `3306`) |
| `DB_USER` | Database user |
| `DB_PASSWORD` | Database password |
| `DB_NAME` | Database name |
| `DB_SSL` | Set to `false` to disable TLS; otherwise TLS 1.2+ is required |
| `APP_USER` | Login username (required) |
| `APP_PASSWORD` | Login password (required) |

## Scripts

| Command | Action |
|---|---|
| `npm run dev` | Start the development server |
| `npm run build` | Create a production build |
| `npm start` | Run the production build |
| `npm run lint` | Run ESLint |

## API

| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/api/orders` | List all orders |
| `POST` | `/api/orders` | Add an order |
| `PUT` | `/api/orders` | Update an order |
| `DELETE` | `/api/orders?id={id}` | Delete an order |
| `GET` | `/api/units` | List units |
| `GET` | `/api/size` | List cake sizes and prices |
| `GET` | `/api/bill/{id}` | PDF bill for one order |
| `GET` | `/api/bills?unit={unitId}` | PDF bills for all orders (`unit` is optional) |

## Project Structure

```
├── db/init.sql          # Schema and seed data
├── src/
│   ├── app/             # Pages, layout and API routes
│   ├── components/      # Order form, order list, summary, navigation
│   ├── lib/             # Database pool and PDF bill generator
│   └── proxy.jsx        # Basic Auth
├── Dockerfile
└── compose.yaml
```

## Customisation

- **Prices:** update the `cake_sizes` table. Keep the labels `400 g` and `800 g`, as the code looks them up by name.
- **Units:** add rows to the `units` table.
- **Branding:** replace `public/logo.png.jpeg` and edit the heading in `src/app/page.jsx`.

## Known Limitations

- PDF bills support only basic English characters. Other scripts, such as Hindi, appear as `?`.