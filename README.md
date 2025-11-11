AIR Frontend
============

This is a Vite + React + Tailwind scaffold for AIR web frontend.

The frontend expects the backend to be running on the same origin or a proxy.
For local development you can run the backend on port 4000 and configure a simple proxy:
- In production, deploy frontend and backend to the same domain or set CORS.

To run locally:
1. cd frontend
2. npm install
3. npm run dev

Ensure backend is running at http://localhost:4000 with /api/openaq endpoint.
