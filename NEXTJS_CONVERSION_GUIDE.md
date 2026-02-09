# GrowVertex Next.js Static Site - Conversion & Deployment Guide

## Overview
Converting your GrowVertex website from React + FastAPI to static Next.js for Hostinger deployment.

## Quick Setup Instructions

### 1. Create New Next.js Project
```bash
npx create-next-app@latest growvertex-static --typescript --tailwind --app --no-src-dir
cd growvertex-static
```

### 2. Configure for Static Export
Edit `next.config.js`:
```javascript
/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  images: {
    unoptimized: true,
  },
  trailingSlash: true,
}

module.exports = nextConfig
```

### 3. Tally Form Integration

**Create Tally Account:**
1. Go to https://tally.so
2. Sign up for free account
3. Create a new form with these fields:
   - Name (required)
   - Email (required)
   - Phone (optional)
   - Company (optional)
   - Service Interest (dropdown: AI Automation, Local SEO, Website Dev, CRM, Full Package)
   - Message (required, text area)

**Configure Email Notifications:**
1. In Tally form settings → Notifications
2. Add email recipients:
   - info@growvertex.online
   - msfyn100@gmail.com
3. Enable "Send submission to email"
4. Customize email template if needed

**Get Embed Code:**
1. In Tally form → Share → Embed
2. Copy the iframe embed code or popup code
3. Get your form ID (looks like: `https://tally.so/r/abc123`)

### 4. Replace Contact Forms

For Contact Page (`app/contact/page.tsx`):
```typescript
export default function Contact() {
  return (
    <div>
      {/* Your page content */}
      <iframe 
        src="https://tally.so/embed/YOUR_FORM_ID?alignLeft=1&hideTitle=1&transparentBackground=1&dynamicHeight=1"
        width="100%"
        height="500"
        frameBorder="0"
        marginHeight={0}
        marginWidth={0}
        title="Contact Form"
      ></iframe>
    </div>
  )
}
```

For Home Page Form:
```typescript
// Option 1: Popup button
<button
  data-tally-open="YOUR_FORM_ID"
  data-tally-emoji-text="👋"
  data-tally-emoji-animation="wave"
>
  Contact Us
</button>

// Add Tally script to layout.tsx
<script async src="https://tally.so/widgets/embed.js"></script>
```

### 5. Copy All Pages and Components

**Pages to convert:**
- Home → `app/page.tsx`
- AI Automation → `app/ai-automation/page.tsx`
- Local SEO → `app/local-seo/page.tsx`
- Website Development → `app/website-development/page.tsx`
- CRM Automation → `app/crm-automation/page.tsx`
- Blog → `app/blog/page.tsx`
- Blog Post → `app/blog/[slug]/page.tsx`
- Contact → `app/contact/page.tsx`
- Booking → `app/booking/page.tsx`

**Components to copy:**
- Copy all components from `/app/frontend/src/components/` to `components/`
- Remove any API calls (axios, fetch to backend)
- Keep UI components (buttons, cards, etc.)

### 6. Static Blog Posts

Create `lib/blog-posts.ts`:
```typescript
export const blogPosts = [
  {
    id: '1',
    title: '10 Ways AI Automation Can Transform Your Local Business',
    slug: 'ai-automation-transform-local-business-2026',
    excerpt: 'Discover how AI automation...',
    content: `Full markdown content here...`,
    author: 'GrowVertex Team',
    date: '2026-02-02',
    keywords: ['AI automation', 'local business'],
  },
  // Add other blog posts
];
```

### 7. Build Static Site
```bash
# Install dependencies
yarn install

# Build static site
yarn build

# This creates 'out/' folder with static files
```

### 8. Deploy to Hostinger

**Method 1: File Manager Upload**
1. Log into Hostinger control panel
2. Go to File Manager
3. Navigate to public_html
4. Delete all existing files
5. Upload all files from `out/` folder
6. Make sure index.html is in root of public_html

**Method 2: FTP Upload**
1. Use FileZilla or similar FTP client
2. Connect with your Hostinger FTP credentials
3. Upload contents of `out/` folder to public_html
4. Ensure proper file permissions (644 for files, 755 for folders)

**Method 3: Git Deployment (if Hostinger supports)**
1. Create `.htaccess` file in public_html:
```apache
# Redirect www to non-www
RewriteEngine On
RewriteCond %{HTTP_HOST} ^www\.(.*)$ [NC]
RewriteRule ^(.*)$ https://%1/$1 [R=301,L]

# Enable compression
<IfModule mod_deflate.c>
  AddOutputFilterByType DEFLATE text/html text/plain text/xml text/css text/javascript application/javascript
</IfModule>

# Browser caching
<IfModule mod_expires.c>
  ExpiresActive On
  ExpiresByType image/jpg "access plus 1 year"
  ExpiresByType image/jpeg "access plus 1 year"
  ExpiresByType image/gif "access plus 1 year"
  ExpiresByType image/png "access plus 1 year"
  ExpiresByType text/css "access plus 1 month"
  ExpiresByType application/javascript "access plus 1 month"
</IfModule>
```

### 9. Testing Email Delivery

1. Deploy the site
2. Fill out the contact form
3. Check both emails:
   - info@growvertex.online
   - msfyn100@gmail.com
4. Verify emails arrive within 1-2 minutes
5. Check spam folders if not received
6. In Tally dashboard, check Submissions to confirm data is received

**If emails don't arrive:**
- Check Tally notification settings
- Verify email addresses are correct in Tally
- Check email provider's spam filters
- Ensure no typos in email addresses

### 10. Custom Domain Setup (if needed)

1. In Hostinger, go to Domains
2. Point your domain to hosting
3. Wait for DNS propagation (24-48 hours)
4. Enable SSL certificate (free Let's Encrypt in Hostinger)

## File Structure After Conversion

```
growvertex-static/
├── app/
│   ├── layout.tsx
│   ├── page.tsx (Home)
│   ├── globals.css
│   ├── ai-automation/
│   │   └── page.tsx
│   ├── local-seo/
│   │   └── page.tsx
│   ├── website-development/
│   │   └── page.tsx
│   ├── crm-automation/
│   │   └── page.tsx
│   ├── blog/
│   │   ├── page.tsx
│   │   └── [slug]/
│   │       └── page.tsx
│   ├── contact/
│   │   └── page.tsx
│   └── booking/
│       └── page.tsx
├── components/
│   ├── Navbar.tsx
│   ├── Footer.tsx
│   └── LeadMagnetSection.tsx
├── lib/
│   └── blog-posts.ts
├── public/
│   ├── growvertex-logo.png
│   └── _next/ (generated)
├── next.config.js
├── package.json
└── tsconfig.json
```

## Important Notes

1. **No Backend Required**: All forms use Tally, no API server needed
2. **SEO Maintained**: Next.js generates proper meta tags and HTML
3. **Fast Loading**: Static files load instantly on Hostinger
4. **Easy Updates**: Change content, rebuild, upload new files
5. **Cost Effective**: No server costs, just hosting

## Troubleshooting

**Build fails:**
- Check Node.js version (use v18 or v20)
- Run `yarn cache clean`
- Delete `node_modules` and `.next`, reinstall

**Images not loading:**
- Ensure `images.unoptimized: true` in next.config.js
- Check image paths start with `/`

**Forms not working:**
- Verify Tally form ID is correct
- Check Tally script is loaded
- Test form directly on Tally first

**404 errors on Hostinger:**
- Ensure all folders have index.html
- Check .htaccess rewrite rules
- Verify trailingSlash: true in config

## Support

For Tally issues: https://tally.so/help
For Next.js: https://nextjs.org/docs
For Hostinger: https://support.hostinger.com

