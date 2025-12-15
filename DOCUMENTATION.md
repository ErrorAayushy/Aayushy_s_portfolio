# Portfolio Architecture & Documentation

## A. Overview
This is a high-performance, secure, and interactive Full Stack Portfolio application designed for Aayushy S. It showcases skills, projects, and provides a secure way to contact the developer.

**Core Technologies:**
- **Frontend**: React (Vite), Framer Motion (Animations), Modern CSS3.
- **Backend**: Python (Flask), SQLAlchemy (Database), Flask-Limiter (Security).
- **Design**: Dark theme, Glassmorphism, Purple accents (`#9747FF`).

## B. Frontend Architecture

### File Structure
```
src/
├── components/
│   ├── Background.jsx       # Animated Particle System (Canvas)
│   ├── SocialVerification.jsx # Bot-proof Social Link Reveal
│   ├── Projects.jsx         # AI-enhanced Project Grid
│   ├── ... (Navbar, Hero, etc.)
├── App.jsx                  # Main Layout & Security Wrappers
├── main.jsx                 # Entry Point & Invisible Watermark
└── index.css                # Global Design System
```

### Key Features
1.  **Invisible Watermark**:
    - Embedded as a comment in `main.jsx`: `Identity: Aayushy S | @sd`.
    - Minification preserves this comment in the build bundle if configured, but here for source proof.
    - Also present in `index.css`.
2.  **Social Verification**:
    - `SocialVerification.jsx` uses a Modal flow.
    - Unlike standard links, `<a>` tags are NOT rendered until verification succeeds.
    - Prevents scrapers from finding LinkedIn/GitHub URLs in the initial HTML.

## C. Backend Architecture

### Flask App (`backend/app.py`)
A single-file robust Flask application serving as the API and Static File Server.

### API Endpoints
1.  **`POST /api/contact`**:
    - Accepts: `{name, email, message}`.
    - Rate Limit: 5 per minute.
    - Sanitizes HTML tags before storage.
2.  **`POST /api/verify-social`**:
    - Accepts: `{name, handle, reason}`.
    - Validates handle format (Regex).
    - Rate Limit: 5 per hour (Strict).
    - Returns: JSON with Social URLs.
3.  **`GET /api/status`**:
    - Health check.
    - Returns Custom Headers: `X-Author-Signature: @sd`.

## D. Security & Anti-Scraping

| Threat | Countermeasure |
| :--- | :--- |
| **Identity Theft** | Invisible Watermarks in Code comments + Headers. |
| **Bot Scraping** | Social links hidden behind dynamic Verification API. |
| **Spam** | Rate Limiting (Flask-Limiter) + HTML Stripping. |
| **Code Theft** | Right-click disabled + Source minification. |

## E. Deployment Guide

### 1. Build Frontend
```bash
npm install
npm run build
```
This generates a `dist/` folder.

### 2. Setup Backend
```bash
cd backend
python -m venv venv
# Activate venv
pip install -r requirements.txt
```

### 3. Production Launch
Serve the `dist` folder via Flask.
```bash
# In backend/app.py
app = Flask(__name__, static_folder='../dist', static_url_path='/')
```
Run with Gunicorn:
```bash
gunicorn -b 0.0.0.0:10000 backend.app:app
```

## F. Maintenance

### Adding Projects
1.  Place new image in `public/assets/`.
2.  Edit `src/components/Projects.jsx` and add object to `projects` array.

### Rotating Secrets
1.  Change `SECRET_KEY` in `backend/.env` (or environment variables).
2.  Restart the Flask server.
