# PlacePilot AI — Production Deployment Guide

This guide describes the end-to-end setup and deployment procedure for launching PlacePilot AI in production. The architecture consists of a PostgreSQL database on Railway, an Upstash Redis Cache, an Express Node API deployed to Railway, and a Next.js frontend deployed to Vercel.

---

## 📋 Prerequisites
Before launching, ensure you have accounts with the following providers:
1. **Railway Account**: Hosting the Backend REST API and production PostgreSQL database.
2. **Vercel Account**: Hosting the frontend Next.js application.
3. **Upstash Account**: Hosting the Serverless Redis caching layer.
4. **Google AI Studio Key**: API access to Gemini 1.5 for roadmap & assessment synthesis.

---

## 🚀 Step-by-Step Deployment Procedure

### 1. Database Setup (Railway)
1. Log into your [Railway Console](https://railway.app).
2. Click **New Project** → **Provision PostgreSQL**.
3. Under the **PostgreSQL** service, go to **Variables** and copy the auto-generated `DATABASE_URL`.
   * Format: `postgresql://postgres:random-password@hostname:port/railway`
4. Set up database tables locally or inside a CI/CD script by running the production migrations:
   ```bash
   cd backend
   npm install
   # Run production migrations & database seed
   npm run migrate:prod
   ```

### 2. Redis Cache Setup (Upstash)
1. Log into your [Upstash Console](https://console.upstash.com).
2. Click **Create Database**. Specify a database name and pick a region nearest to your API server (e.g., `bom1` / Mumbai or `us-east-1`).
3. Under the database details, scroll to **Redis Connect URL** and copy the secure SSL/TLS connection string:
   * Format: `rediss://default:token@hostname:port`

### 3. Backend API Deployment (Railway)
1. Inside the Railway console, click **New** → **GitHub Repo** and connect your `PlacePilot` repository.
2. Direct Railway to the `/backend` subdirectory when configuring the service root path.
3. Railway automatically detects `railway.json` and builds the service using **NIXPACKS** or the repository `Dockerfile`.
4. Navigate to **Variables** under the service and configure the production environment variables:
   * `PORT`: `5000`
   * `NODE_ENV`: `production`
   * `DATABASE_URL`: *(Your Railway PostgreSQL string)*
   * `REDIS_URL`: *(Your Upstash Redis connection URL)*
   * `JWT_SECRET`: *(Minimum 32 character random crypt string)*
   * `JWT_REFRESH_SECRET`: *(Minimum 32 character random crypt string)*
   * `ADMIN_JWT_SECRET`: *(Minimum 32 character random crypt string separate from JWT_SECRET)*
   * `GEMINI_API_KEY`: *(Your Google AI Studio Gemini API Key)*
   * `NEXT_PUBLIC_APP_URL`: *(Leave blank for now; you will fill this after Vercel deployment)*
5. Click **Deploy**. Once completed, click **Generate Domain** under settings, or copy your public Railway API URL:
   * e.g., `https://placepilot-backend.up.railway.app`

### 4. Frontend Web App Deployment (Vercel)
1. Log into your [Vercel Dashboard](https://vercel.com).
2. Click **Add New** → **Project** and select your `PlacePilot` repository.
3. In the project setup panel:
   * **Framework Preset**: select `Next.js`.
   * **Root Directory**: set to `frontend`.
4. Expand **Environment Variables** and insert the production variables:
   * `NEXT_PUBLIC_API_URL`: *(Your Railway Backend URL, e.g., `https://placepilot-backend.up.railway.app`)*
   * `NEXT_PUBLIC_APP_URL`: *(Your temporary Vercel project domain or production domain)*
   * `NEXT_PUBLIC_GEMINI_API_KEY`: *(Your Google AI Studio Gemini API Key)*
5. Click **Deploy**. Vercel will bundle the Next.js static and SSR pages in the `bom1` (Mumbai) region.
6. Once deployed, copy your public Vercel URL (e.g., `https://placepilot.vercel.app`).

### 5. Finalizing CORS Configuration
1. Go back to your **Railway Console** → **Backend Service** → **Variables**.
2. Update the variable `NEXT_PUBLIC_APP_URL` with your final Vercel frontend URL:
   * e.g., `NEXT_PUBLIC_APP_URL=https://placepilot.vercel.app`
3. Railway will trigger an automatic redeployment to apply the updated CORS origin whitelist.

### 6. Verification Checklist
1. **Health Ping**: Navigate to `https://your-backend.up.railway.app/api/health`. It must return:
   ```json
   {
     "status": "ok",
     "timestamp": "2026-05-26T16:15:30.000Z",
     "database": "connected",
     "redis": "connected",
     "version": "1.0.0"
   }
   ```
2. **Registration & Auth**: Go to `https://your-app.vercel.app/register` and create a student account.
3. **Onboarding & AI Generation**: Go through onboarding, pick a company (e.g., Google), and generate a roadmap.
4. **Mock Assessment & Proctoring**: Complete assessment node 1. Check if the camera proctoring works and submits score properly.
5. **Placement Admin Access**: Go to `/admin/login`, log in with `head@placepilot.ai` / `Admin@1234` to verify the Placement Officer B2B Portal!

---

## 🛠️ Common Issues & Fixes

### 1. `Error: P1001: Can't reach database server...`
* **Cause**: Incorrect database username/password, or PostgreSQL database went offline or paused on Railway.
* **Fix**: Navigate to your Railway project dashboard, confirm that the PostgreSQL plugin container is green and running, and check that `DATABASE_URL` matches the credentials displayed in the Connect tab.

### 2. CORS Block Error in Browser Console (`CORS preflight channel failed`)
* **Cause**: The `NEXT_PUBLIC_APP_URL` variable in your Railway backend is empty, typoed, or lacks `https://`.
* **Fix**: Open the Railway variables dashboard, verify that `NEXT_PUBLIC_APP_URL` matches your Vercel URL exactly (no trailing slash, e.g. `https://placepilot.vercel.app`), save, and trigger a redeploy.

### 3. Redis Connection Failures / Application Slowdown
* **Cause**: Incorrect Redis URL scheme (using `redis://` instead of Upstash's required SSL `rediss://`), or Upstash request limit reached.
* **Fix**: Ensure your `REDIS_URL` uses the `rediss://` protocol (note the double 's' for SSL/TLS) when connecting to Upstash, or check your Upstash billing metrics.

### 4. `Error validating: This line is invalid...` during Prisma migrations
* **Cause**: Out-of-sync Prisma versions, or syntactical discrepancies in `schema.prisma`.
* **Fix**: Run `npx prisma generate` to force a rebuild of the client's internal query engine metadata, and run `npx prisma validate` to catch errors before pushing schema changes.

### 5. Gemini Node generation fails and falls back to mock roadmaps
* **Cause**: Expired Google AI Studio API Key, or key missing from production variables.
* **Fix**: Generate a fresh API key inside Google AI Studio, ensure that it is fully propagated to Railway's variables list as `GEMINI_API_KEY`, and trigger a redeploy of the backend container.
