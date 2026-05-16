# Bug Tracker FE — Group 4

Public bug-report form for the Group 4 API. Built with Next.js 14 (App Router) + Tailwind CSS.

## Deployed Backend

`https://group-project-backend-group-4.onrender.com`

## Getting Started

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build
```

## Environment Variables

| Variable              | Default                 | Description          |
| --------------------- | ----------------------- | -------------------- |
| `NEXT_PUBLIC_API_URL` | `http://localhost:3000` | Backend API base URL |

Set in `.env.local` for local dev. In production (Vercel/Render), set via the hosting dashboard.

## API Endpoint Used

`POST /issues` — public (no auth required).

Request body:

```json
{
  "title": "Broken search",
  "body": "The search functionality is not working for movies with special characters.",
  "contact": "alice@example.com"
}
```

## Form States

| State                      | Behavior                                                                   |
| -------------------------- | -------------------------------------------------------------------------- |
| **Success (201)**          | Confirmation with issue number, form clears, "Report Another Issue" button |
| **Validation error (400)** | Inline errors next to each offending field, from the API's `details` array |
| **Network/server error**   | Non-technical message, form data preserved, retry button                   |

---

## Individual Workflow Writeup

# Prompts

- For each feature I would build context for the agent to use, everything it needed should have been in the context.
- I would then ask it to read the context and ask any questions if needed, and just start working on whatever was written in sprint-5.md
- For the bug reporter the agent did very well the first time and so I had a working product after the first prompt
- For the admin issues page the agent did not do good. I had to get it to fix some things and it was still having trouble.

# Results

## What was kept and what was cut

- **Kept**: Next.js 14 App Router + TypeScript + Tailwind CSS scaffold, single-page form with all three states (success, validation error, network error), header/footer branding, light and dark mode, bug icon in header, bug report format (title, description, contact, submit), dark mode background, admin issues page.
- **Cut**: I changed 'http://localhost:3000' to 'http://localhost:3001', removed the scroll thingy on the page, change dragon icon in the header back to a bug, removed dragon icon, removed dragon background.

# What I would do differently next time

- I would implement new features in a new directory. The agent did not do as good of a job implementing the admin page because it was getting confused from all the files for the bug reporter.
