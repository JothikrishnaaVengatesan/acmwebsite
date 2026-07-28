# ACM Student Chapter Website — Project Plan

## 1. Purpose & Audience

**Goal:** Build a website for an ACM student chapter that showcases the chapter, drives event signups, supports member recruitment, and archives past work (talks, hackathons, projects).

**Primary users:**
- Current members
- Prospective students
- Faculty advisors
- Event attendees
- Alumni / recruiters

## 2. Feature List

### Must-have (MVP)
- Home page — mission, upcoming event highlight, hero banner
- About page — chapter history, ACM affiliation, faculty advisor
- Events page — upcoming + past events, with dates/descriptions
- Team/Officers page — exec board with photos, roles, contact
- Join Us / Membership page — how to join, benefits, signup form
- Contact page — email, social links, contact form
- Responsive design (mobile-first)

### Should-have
- Blog/News section — recaps, announcements, tech articles
- Gallery — photos from events/hackathons
- Resources page — links to workshops, past slides, recordings
- Event registration form (with confirmation email)
- Newsletter signup

### Nice-to-have (v2)
- Member portal/login (attendance tracking, points/badges)
- Admin dashboard to manage events/blog without touching code
- Sponsor/partners section
- Search functionality
- Dark mode toggle
- Discord/Slack integration (live member count, announcements)

## 3. Tech Stack

| Layer | Simple option (static, fast to ship) | Fuller option (dynamic, scalable) |
|---|---|---|
| Frontend | HTML/CSS/JS or static site generator (Astro/Hugo) | React/Next.js |
| Styling | Tailwind CSS | Tailwind CSS |
| Backend/CMS | None — content in Markdown files | Node.js/Express + headless CMS (Sanity/Strapi) or Next.js API routes |
| Database | None needed | PostgreSQL/MongoDB (events, members, forms) |
| Forms | Formspree/Google Forms embed | Custom API + email service (Resend/SendGrid) |
| Hosting | GitHub Pages / Netlify / Vercel (free) | Vercel/Render + managed DB |
| Auth (member portal) | — | NextAuth.js or Clerk |

**Recommended stack:** Next.js + Tailwind CSS, deployed on Vercel (free tier), with events/blog content in Markdown or a lightweight headless CMS. Professional now, room to grow later without a rewrite.

## 4. Site Structure

```
/                → Home
/about           → About + officers
/events          → Events list
/events/[slug]   → Event detail page
/blog            → Blog/news list
/blog/[slug]     → Blog post
/join            → Membership signup
/contact         → Contact form
/gallery         → Photo gallery
```

## 5. Implementation Phases

### Phase 1 — Setup (Week 1)
- Set up GitHub repo, project scaffold (Next.js + Tailwind)
- Design wireframes (Figma or paper) for Home, Events, Join
- Decide on brand colors/logo (check ACM branding guidelines)

### Phase 2 — Core Pages (Weeks 2–3)
- Build Home, About, Contact, Team pages with static content
- Build responsive nav + footer
- Deploy early to Vercel for a live link from day one

### Phase 3 — Dynamic Content (Weeks 3–4)
- Events page: pull from Markdown files or CMS, sort by date, filter upcoming vs past
- Blog: same pattern
- Add event registration form (Formspree is fastest to ship)

### Phase 4 — Polish (Week 5)
- SEO basics: meta tags, Open Graph images, sitemap.xml
- Accessibility pass (alt text, contrast, keyboard nav)
- Performance check (Lighthouse score)
- Analytics (Plausible or Google Analytics)

### Phase 5 — Launch & Maintain
- Custom domain (if budget allows) or university subdomain
- Assign a "web team" role; write a short README for future officers
- Recurring maintenance: update officers page yearly, archive past events

## 6. Content Checklist (gather before building)

- [ ] Chapter mission statement & history
- [ ] Officer names, roles, photos, bios
- [ ] Faculty advisor info
- [ ] Logo, brand colors
- [ ] Past event write-ups/photos
- [ ] Social media links (Instagram, LinkedIn, Discord)

## 7. Suggested Build Order for an Agentic Coding Tool

1. Scaffold Next.js + Tailwind project
2. Build shared layout (nav, footer, base styles)
3. Build static pages: Home, About, Contact, Team
4. Build Events (list + detail) using Markdown-based content collection
5. Build Blog (list + detail) using same content pattern
6. Add Join/membership form (Formspree integration)
7. Add Gallery page
8. SEO + accessibility + performance pass
9. Deploy to Vercel, connect domain
