# How to Put This Website Live — Step by Step

This folder (`H:\claude\hospital-website`) contains the complete new website for
**shriakalpurakhhospital.com**. Follow these steps once; after that, updating the
site is just "upload changed files to GitHub" and it goes live automatically.

---

## Step 1 — Create a GitHub repository

1. Go to https://github.com and sign in (same account as the drdilpreet-website).
2. Click the **+** (top right) → **New repository**.
3. Repository name: `hospital-website`
4. Keep it **Public**, do NOT tick any checkboxes. Click **Create repository**.

## Step 2 — Upload the website files

1. On the new empty repository page, click **"uploading an existing file"** link.
2. Open File Explorer at `H:\claude\hospital-website`.
3. Select ALL files and folders (index.html, gallery.html, css, js, images,
   this guide) and drag them into the GitHub upload box.
   - If folders won't drag, open each folder and drag files in batches —
     GitHub keeps the folder structure if you drag the folders themselves.
4. Wait for all uploads to finish (the images take a minute — about 20 MB).
5. Click **Commit changes** (green button at the bottom).

## Step 3 — Connect Vercel (free hosting)

1. Go to https://vercel.com and click **Sign Up** → **Continue with GitHub**.
2. Authorize Vercel to access your GitHub account.
3. On the Vercel dashboard, click **Add New…** → **Project**.
4. Find `hospital-website` in the list and click **Import**.
5. Change nothing (it auto-detects a static site). Click **Deploy**.
6. In ~30 seconds you get a live preview at something like
   `hospital-website-xxxx.vercel.app`. Open it and check the site.

## Step 4 — Point your domain to Vercel

1. In the Vercel project, go to **Settings → Domains**.
2. Type `shriakalpurakhhospital.com` and click **Add**. Also add
   `www.shriakalpurakhhospital.com` (Vercel will offer this automatically).
3. Vercel shows you DNS records to set. Typically:
   - **A record**: name `@`, value `76.76.21.21`
   - **CNAME record**: name `www`, value `cname.vercel-dns.com`
   (Use exactly what Vercel's page shows — it may differ slightly.)
4. Now open https://hpanel.hostinger.com and log in.
5. Go to **Domains → shriakalpurakhhospital.com → DNS / Name Servers**.
6. Delete the existing **A record** for `@` and add the one Vercel gave you.
   Change the **CNAME** for `www` to Vercel's value.
7. Wait 1–24 hours (usually under an hour). Vercel's Domains page will show
   a green tick when it's working. HTTPS (the padlock) is automatic and free.

## Step 5 — Stop paying for Hostinger hosting

Once the site works at shriakalpurakhhospital.com via Vercel:

1. In Hostinger, cancel/turn off auto-renewal for the **Website Builder /
   hosting plan** only.
2. KEEP the **domain registration** — that's what makes
   shriakalpurakhhospital.com yours (roughly ₹700–900/year).

---

## Updating the site later

1. Edit files here (or ask Claude to edit them).
2. Go to the GitHub repository → open the file → click the pencil icon to edit,
   or use **Add file → Upload files** to replace files.
3. Commit — Vercel republishes automatically within a minute.
