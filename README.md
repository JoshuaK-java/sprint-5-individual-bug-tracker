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

# sprint-5-individual-bug-tracker write-up

# Prompts Used

## Prompt 1 (initial scaffold)

> "Read sprint-5.md and openapi.yaml in this folder. Build the Bug Tracker FE described in the sprint doc against the API in the spec."

## Prompt 2 (style refinement)

> "Use Tailwind CSS. Give it a full page with a header, the form in a centered card, and a footer with branding." Note: this was a question the agent asked me.

## Prompt 3

> "Add a dark mode and make the page look more full"

## Prompt 4

> "Remove the slider, I dont want any scrolling on this page, and add a cool dragon somewhere while ur at it"

## Prompt 5

> "nah put the bug icon back. Also that was a lame dragon, make something crazy for the background."

## Prompt 6

> "make it so that the background is hidden when the user is in light mode"

## Prompt 7

> "get rid of the dragon drawing in the background and add the images in the res folder in the background, make it look cool, add the images on either side of the bug report section. Make it have the same effect as the dragon.get rid of the dragon drawing in the background and add the images in the res folder in the background, make it look cool, add the images on either side of the bug report section. Make it have the same effect as the dragon."

## Prompt 8

> "i added more images, just cover the background with them."

## Prompt 9

> "Use the images in the res folder to completely cover the background in dark mode. Also make it look nice."

## Prompt 10

> "Use the images in the res folder to completely cover the background in dark mode. Also make it look nice."

# Results

## What was kept and what was cut

- **Kept**: Next.js 14 App Router + TypeScript + Tailwind CSS scaffold, single-page form with all three states (success, validation error, network error), header/footer branding, light and dark mode, bug icon in header, bug report format (title, description, contact, submit), dark mode background.
- **Cut**: I changed 'http://localhost:3000' to 'http://localhost:3001', removed the scroll thingy on the page, change dragon icon in the header back to a bug, removed dragon icon, removed dragon background.

# What I would do differently next time

- I would be more specific with how I want the page to look. The AI generated some basic stuff and it looks alright, but I would want something more custom.
