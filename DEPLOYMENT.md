# Deployment Guide

## Quick Start
1.  **Frontend**: `npm run build`
2.  **Backend**: `gunicorn backend.app:app`

## Environment Variables
Set these on your cloud provider (Render/Railway/Vercel):

| Variable | Description | Example |
| :--- | :--- | :--- |
| `FLASK_ENV` | Environment Mode | `production` |
| `SECRET_KEY` | Flask Security Key | `random_string_here` |
| `DATABASE_URL` | DB Connection (Optional) | `sqlite:///portfolio.db` |

## Deployment Strategy
**Recommended**: Deploy as a single Monorepo on **Render.com**.

1.  **Build Command**:
    ```bash
    pip install -r backend/requirements.txt && npm install && npm run build
    ```
2.  **Start Command**:
    ```bash
    cd backend && gunicorn app:app
    ```
3.  **Root Directory**: `.` (Base)

This ensures Flask serves the React static files from the `dist/` folder built in step 1.

## Verifying Security
- Check Response Headers for `X-Author-Signature: @sd`.
- Try to spam the contact form to test Rate Limiting.
