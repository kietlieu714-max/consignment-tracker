# 🥟 Consignment Tracker - Setup Guide

Vietnamese Food Inventory System for Sacred Valley Markets

## What This Does

- **Track drop-offs** at Zegarra's, Winnies, and Llimpipaq
- **Auto-calculate commissions** (s/. 2 per pack)
- **Generate WhatsApp messages** with summaries
- **Market-specific links** so each market sees only their data
- **Online persistence** - data saved to cloud database

---

## Quick Setup (3 Steps)

### Step 1: Create Supabase Database (5 minutes)

1. Go to **[supabase.com](https://supabase.com)**
2. Sign up (free tier - no credit card needed)
3. Click **"New Project"**
   - Name: `consignment-tracker`
   - Database Password: (create one - save it!)
   - Region: Choose closest to Peru
   - Click **"Create new project"** (takes ~2 min)

4. **Create the table:**
   - Click **"Table Editor"** in left sidebar
   - Click **"New Table"**
   - Table name: `dropoffs`
   - Turn OFF "Enable Row Level Security" (important!)
   - Add these columns:

   | Column Name      | Type        | Default Value           | Extra Settings |
   |-----------------|-------------|-------------------------|----------------|
   | id              | int8        | -                       | Primary Key, Auto-increment |
   | created_at      | timestamptz | now()                   | -              |
   | market          | text        | -                       | Required       |
   | product         | text        | -                       | Required       |
   | packs_dropped   | int4        | -                       | Required       |
   | free_samples    | int4        | 0                       | -              |
   | recipient_name  | text        | NULL                    | Optional       |
   | price           | float8      | 29                      | -              |
   | commission      | float8      | 2                       | -              |

   - Click **"Save"**

5. **Get your API keys:**
   - Click **"Settings"** (gear icon) → **"API"**
   - Copy these two values:
     - `Project URL` (looks like: https://xxxxx.supabase.co)
     - `anon public` key (long string)

---

### Step 2: Create Vercel Account (2 minutes)

1. Go to **[vercel.com](https://vercel.com)**
2. Click **"Sign Up"**
3. Choose **"Continue with GitHub"** (easiest)
4. Authorize Vercel

---

### Step 3: Deploy to Vercel (3 minutes)

**Option A: Drag & Drop (Easier)**

1. On your computer, find the `consignment-tracker` folder
2. Zip the entire folder
3. Go to [vercel.com/new](https://vercel.com/new)
4. Drag and drop the zip file
5. Click **"Deploy"**
6. Add environment variables:
   - Click **"Environment Variables"**
   - Add `NEXT_PUBLIC_SUPABASE_URL` = (your Project URL from Step 1)
   - Add `NEXT_PUBLIC_SUPABASE_ANON_KEY` = (your anon key from Step 1)
7. Click **"Deploy"** again

**Option B: GitHub (Recommended)**

1. Create GitHub account if needed
2. Create new repository called `consignment-tracker`
3. Upload the `consignment-tracker` folder to GitHub
4. Go to [vercel.com/new](https://vercel.com/new)
5. Click **"Import Git Repository"**
6. Select your `consignment-tracker` repo
7. Add environment variables:
   - `NEXT_PUBLIC_SUPABASE_URL` = (your Project URL)
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY` = (your anon key)
8. Click **"Deploy"**

Wait ~2 minutes. You'll get a URL like: `https://consignment-tracker-xyz.vercel.app`

---

## Using the Tracker

### Admin View (You)
- Go to: `https://your-app.vercel.app`
- Click **"+ New Drop-off"**
- Fill in market, product, packs, samples
- Click **"Save Drop-off"**

### Generate WhatsApp Message
- Click **"📱 WhatsApp"** button for any market
- Opens pre-filled message with summary
- Send to market owner

### Market-Specific Links
- Click **"🔗 Copy Link"** for each market
- Share with market owners
- They only see their own data
- Links look like: `https://your-app.vercel.app/market/zegarras`

---

## Market Links

Once deployed, share these with each market:

- **Zegarra's:** `https://your-app.vercel.app/market/zegarras`
- **Winnies:** `https://your-app.vercel.app/market/winnies`
- **Llimpipaq:** `https://your-app.vercel.app/market/llimpipaq`

(Replace `your-app` with your actual Vercel URL)

---

## Features

✅ **Mobile-friendly** - works on any phone  
✅ **Instant loading** - no 10-second wake-up delay  
✅ **Persistent data** - never loses info  
✅ **Auto-calculations** - commission computed automatically  
✅ **WhatsApp integration** - one-click message generation  
✅ **Privacy** - each market sees only their data  

---

## Troubleshooting

**"Can't fetch drop-offs"**
- Check your environment variables in Vercel
- Make sure Supabase URL and key are correct
- Verify RLS is turned OFF on the `dropoffs` table

**"Table doesn't exist"**
- Double-check table name is exactly `dropoffs` (lowercase)
- Verify all columns are created correctly

**Markets can't see their data**
- Make sure you're using the correct market link
- Valid market IDs: `zegarras`, `winnies`, `llimpipaq`

---

## Future Enhancements

Want to add later:
- **Sales tracking** - record what sold vs. what's left
- **Photo uploads** - attach photos of products at markets
- **Payment tracking** - mark when commissions are paid
- **Analytics** - best-selling products, revenue trends
- **Notifications** - WhatsApp alerts when inventory is low

---

## Tech Stack

- **Frontend:** Next.js 14 (React framework)
- **Database:** Supabase (PostgreSQL)
- **Hosting:** Vercel (serverless, always-on)
- **Free Tier:** Covers ~500k API requests/month

---

## Support

Questions? Need changes? Just ask! 🌿
