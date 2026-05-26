# DraftMind

A content generation platform which generate blogs, email drafts, and social captions using Groq's LLaMA 3.3 model.

## Features

- AI content generation
- Blog, email, and social caption formats
- Premium modern UI
- Authentication system
- Content history tracking
- Responsive dashboard
- Protected routes
- Smooth animations and transitions

## Stack

- **Frontend**: React 19 + Vite + Tailwind v4
- **Backend**: Node.js + Express 5 + MongoDB + Mongoose
- **AI**: Groq SDK (LLaMA 3.3 70B)
- **Auth**: JWT (stored in localStorage)

## Quick Start

### 1. Prerequisites
- Node.js 18+
- MongoDB (local or Atlas)
- Groq API key — free at [console.groq.com](https://console.groq.com)

### 2. Backend

in bash
cd draftmind-backend
npm install
cp .env
# Edit .env — add MONGODB_URI, GROQ_API_KEY and JWT_SECRETKEY
npm run dev


Server starts on `http://localhost:5000`

### 3. Frontend

in bash
cd draftmind-frontend
npm install
cp .env
# VITE_API_URL=http://localhost:5000/api (default, no change needed for local)
npm run dev


App starts on `http://localhost:5173`

## API Endpoints

| Method | Path | Auth | Description |
|--------|------|------|-------------|
| POST | `/api/auth/register` | — | Create account |
| POST | `/api/auth/login` | — | Sign in, get JWT |
| GET  | `/api/auth/me` | ✓ | Get current user |
| POST | `/api/generate` | ✓ | Generate content |
| GET  | `/api/history` | ✓ | List generations |
| GET  | `/api/history/:id` | ✓ | Get one generation |
| DELETE | `/api/history/:id` | ✓ | Delete generation |

## Free Plan Limits

- 10 generations per account
- 20 generations per 15 minutes (rate limit)

## Future Improvements

- Multi-language support
- Team collaboration
- Export to PDF
- AI rewrite assistant
- Dark mode

---

## Author

Built by Zaid Ali
