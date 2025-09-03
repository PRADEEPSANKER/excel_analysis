# Excel Analytics Platform (MERN)

This repository contains a starter MERN project for uploading Excel files, parsing them, and rendering charts.

## Structure
- server/  — Express API (auth, upload)
- client/  — React frontend (login/register, upload, charts)

## Quickstart (local)
1. Start MongoDB locally.
2. Server:
   - cd server
   - copy .env.example -> .env and fill values
   - npm install
   - npm run dev
3. Client:
   - cd client
   - npm install
   - npm start

Notes:
- The frontend expects the API at http://localhost:5000/api by default. Change REACT_APP_API_BASE if needed.
- This is a scaffold with core functionality. Add production hardening, validation and tests for a full product.
