# Local2Global

Multilingual digital-store MVP for small and home-based Indian businesses.

## Stack
- React + Vite
- Node.js + Express
- PostgreSQL + Prisma
- JWT authentication
- Demo COD/online payment flow
- 8-language UI/translation scaffold

## Run
### Backend
```bash
cd backend
npm install
cp .env.example .env
# create PostgreSQL database and set DATABASE_URL
npx prisma generate
npx prisma migrate dev --name init
npm run seed
npm run dev
```

### Frontend
```bash
cd frontend
npm install
npm run dev
```

Open http://localhost:5173.

## Demo accounts
- Seller: `lakshmi@example.com` / `demo123`
- Admin: `admin@local2global.com` / `demo123`
- Customer: `customer@local2global.com` / `demo123`

The online payment flow is intentionally a **demo payment** for the prototype; no real card/UPI credentials are processed.
