# Qabul24 Frontend

Qabul24 tibbiy qabul tizimining frontend qismi.

## Texnologiyalar

- Frontend: React, TypeScript, Vite, Tailwind CSS

## Ishga tushirish

1. Paketlarni o'rnatish:

```bash
npm install
```

2. `.env` fayl yarating. Namuna:

```bash
VITE_API_URL=http://localhost:4000/api
```

3. Frontend:

```bash
npm run dev
```

Frontend: `http://127.0.0.1:5173`

Backend URL `.env` dagi `VITE_API_URL` orqali sozlanadi.

## Deploy

Frontend repo rootdan push qilinadi. Backend `server/` papkasidan alohida repo sifatida push qilinadi.

Frontend hostingda environment variable:

```bash
VITE_API_URL=https://your-backend-domain.com/api
```
