# SubSentinel AI — Subscription Defense

## Project Overview
A subscription management dashboard that monitors, tracks, and helps cancel subscriptions and free trials. Uses AI to analyze spending and generate cancellation emails.

## Architecture
- **Backend**: Node.js/Express (`server.js`) — serves the HTML app and provides AI API endpoints
- **Frontend**: Standalone HTML app (`index.html`) with Tailwind CSS, Chart.js, Font Awesome
- **AI**: Replit AI Integrations (OpenAI-compatible, no API key needed, billed to Replit credits)

## Running the App
```bash
npm start        # Start production server on port 5000
```
The workflow "Start application" runs `npm start` automatically.

## AI Endpoints
- `POST /api/ai-chat` — Streaming chat assistant with subscription context
- `POST /api/ai-email` — AI-generated cancellation emails for a given subscription

## Key Features
- Dashboard with spending analytics and charts
- Subscription tracking with billing cycles
- Free trial monitoring with countdown
- AI Review Queue (auto-detected subscriptions)
- Alerts & Reminders
- **AI Assistant** (live) — conversational AI that knows your subscription data
- Cancellation Assistant with AI-generated emails
- Account integrations (Gmail, Outlook, PayPal)

## Login
Demo mode — use any email + password `demo123`

## Environment Variables
- `AI_INTEGRATIONS_OPENAI_API_KEY` — Auto-set by Replit AI Integrations
- `AI_INTEGRATIONS_OPENAI_BASE_URL` — Auto-set by Replit AI Integrations

## Bug Fixes Applied
- Fixed CSS `system_ui` → `system-ui` typos (2 places)
- `generateAICancellationEmail` now uses real AI via `/api/ai-email`
- App was not running (no workflow) — fixed by creating Express server + workflow
