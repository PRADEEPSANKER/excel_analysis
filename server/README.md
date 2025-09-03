# Server (Express)

Instructions:

1. Copy `.env.example` to `.env` and fill values.
2. Run `npm install`
3. Run `npm run dev` (requires nodemon) or `npm start`.

API endpoints:
- POST /api/auth/register
- POST /api/auth/login
- POST /api/upload  (multipart form with key 'file', requires x-auth-token header)
- GET /api/upload   (requires x-auth-token header)
