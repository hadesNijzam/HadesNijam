# HadesNijam — ML Journey Site v2

Dark crimson ML journey site. Firebase Firestore real-time backend. GitHub Pages hosting.

---

## Quick Start

### 1. Create Firebase project
- Go to https://console.firebase.google.com
- Add project → Enable Firestore → Start in test mode

### 2. Get your config
- Project Settings → Your apps → Add Web app
- Copy the firebaseConfig object

### 3. Paste config into all 3 HTML files
Search for `YOUR_API_KEY` in:
- `index.html`
- `admin.html`
- `blog-post.html`

Replace the entire firebaseConfig block in each file.

### 4. Set your bootstrap password
In `admin.html` find this line and change it before deploying:
```js
const BOOTSTRAP_PASSWORD = "change_me_123";
```
After your first login, go to Settings → Change Password to store it in Firebase.

### 5. Push to GitHub & enable Pages
```bash
git init
git add .
git commit -m "init"
git remote add origin https://github.com/YOURUSERNAME/REPONAME.git
git push -u origin main
```
Then: GitHub repo → Settings → Pages → Source: main branch / root

Your site: `https://YOURUSERNAME.github.io/REPONAME/`

---

## Admin Panel

Go to `/admin.html` on your live site.

| Section | What you can manage |
|---|---|
| Hero | Eyebrow, name, tagline, description, both CTA buttons + their links |
| Journey | Add/delete timeline milestones |
| Projects | Add/delete project cards with tags + GitHub links |
| Blog | Write/delete posts in Markdown |
| About & Socials | Bio + GitHub, Twitter/X, LinkedIn, LeetCode links |
| Settings | Favicon URL + change admin password |

All changes are **instant** on the live site. No GitHub push needed for content.

---

## Favicon Setup

1. Upload your logo image anywhere publicly accessible
   - Easiest: add `assets/logo.png` to your GitHub repo and use the raw URL:
   `https://raw.githubusercontent.com/YOURUSERNAME/REPONAME/main/assets/logo.png`
2. Go to Admin → Settings → paste the URL → Save
3. Favicon updates on next page load

---

## Firestore Structure

```
/site/hero        → eyebrow, name, tagline, description,
                    ctaPrimary, ctaPrimaryLink,
                    ctaSecondary, ctaSecondaryLink
/site/about       → bio, github, twitter, linkedin, leetcode
/site/settings    → faviconUrl, adminPassword
/journey/{id}     → date, title, description, createdAt
/projects/{id}    → title, description, tags, github, createdAt
/blogs/{id}       → title, excerpt, tags, date, content, createdAt
```

---

## Firestore Security Rules

In Firebase Console → Firestore → Rules:

```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /{document=**} {
      allow read: if true;
      allow write: if true;
    }
  }
}
```

For tighter security later, enable Firebase Auth and restrict writes to authenticated users.

---

## Design Tokens

Edit `css/style.css` top section:

```css
:root {
  --bg:      #0d0d0d;   /* background */
  --red:     #e8003d;   /* accent — change to shift the whole vibe */
  --white:   #ffffff;   /* primary text */
  --muted:   #888888;   /* secondary text */
}
```

---

## Tech Stack

- HTML + CSS + Vanilla JS — zero build tools
- Firebase Firestore — real-time database
- Bebas Neue + Space Mono + Syne — Google Fonts
- Devicons CDN — 22 floating ML/DS tool icons
- marked.js — Markdown rendering for blog posts
- SVG grain overlay — subtle noise texture, no external file
