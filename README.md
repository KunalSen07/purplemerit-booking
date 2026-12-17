# Creators.app: login and bookings

A Next.js build of the supplied Figma design: landing page, creator sign-in, profile setup, website preview, call bookings and availability. All 45 Figma frames are built. Each has a screenshot test against its Figma export, except the landing page, whose placeholder content was replaced on purpose.

**Live demo:** https://purplemerit-booking-seven.vercel.app (log in with `aanya@example.com` / `Creator@123`)

**Code:** https://github.com/KunalSen07/purplemerit-booking

## Run

Requires Node 22 or newer.

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Demo data

| What | Value |
|---|---|
| Existing account | `aanya@example.com` / `Creator@123` |
| Phone code | `123456` (any valid mobile number) |
| Any other email, e.g. your Gmail | creates a new account, which you can log in to again later (see below) |
| Taken username | `aanya` (suggestions are offered) |
| Photo upload | images up to 5 MB; anything else shows the upload-failed screen |

## Sign-in and protected pages

| Page | Signed out | Signed in |
|---|---|---|
| `/` landing page | shown | shown |
| `/login` sign-in | shown | goes to `/home` |
| `/home`, `/bookings`, `/bookings/availability`, `/welcome` | goes to sign-in, then back to the page | shown |
| `POST /api/requests/:id`, `POST /api/availability` | `401` | allowed |

How it works:

1. Logging in, creating an account or entering the right phone code sets a `session` cookie. It is `HttpOnly` (page scripts cannot read it), `SameSite=Lax`, `Secure` in production, and lasts 7 days.
2. The cookie holds the user and an expiry, signed with HMAC-SHA256. A cookie that was edited or has expired counts as signed out. See `src/server/session.ts`.
3. `src/proxy.ts` (the Next.js 16 name for middleware) checks the cookie before a page renders. It redirects to `/login?next=<page>`, and after sign-in the app returns to that page. Only paths inside the app are accepted as `next`.
4. The proxy is only a fast redirect. The API routes that change data check the session again themselves, as the Next.js authentication guide recommends.
5. "Log out" is in the account menu at the bottom of the sidebar (click the name). It clears the cookie and the demo data, then returns to the landing page.

Accounts:

- Any email can create an account. The password is stored as a salted scrypt hash, never as plain text.
- Accounts are kept in server memory because there is no database. A new account works until the server restarts; on Vercel that can happen after a few idle minutes. The demo account always works.
- Signing up again with the same email is refused with "An account with this email already exists".
- No real email or SMS is sent: the reset link is simulated and the phone code is always `123456`.
- Google and Apple sign-in buttons are visual only.

## Walkthrough

**Landing** (`/`): follows the layout of the lo-fi landing frame, with real copy, a screenshot of the Bookings page and three feature cards. "Sign In", "Join as a Creator" and "Get Started" open sign-in; "Learn More" scrolls to the features.

**Login** (`/login`). Opening any app page while signed out also lands here.
1. Enter `aanya@example.com`, then the password, to sign in. "Forgot password" leads to the reset screens.
2. Enter any other email to create an account: set a password, choose a username, add a photo and crop it.
3. "Use Mobile Number" switches to phone sign-in with a 6-digit code.
4. After the profile, the website preview lets you pick a colour and font. "Complete Building the Website" opens Bookings.

**Bookings** (`/bookings`), following the Figma prototype links:
- "View details" opens the request side panel; ✕ closes it.
- "Decline" (on a card or in the panel) opens the decline dialog. "Close" and "Cancel" return to the list, and "Decline request" shows the refunded state with Undo.
- "Accept" confirms a request.
- The ⋯ button on an upcoming call opens its menu.
- On the call notification, "Remind me in 5 min" moves to the "call started" notification.

**Availability** (`/bookings/availability`)
- Turn days on or off, add hours (taken times are marked "In use"), and copy one day's hours to other days.
- Add unavailable days. Choosing days that have booked calls shows a warning.
- "Save availability" shows a saving state, then a confirmation. Leaving with unsaved changes asks first.

**Log out:** click the account name at the bottom of the sidebar.

**Home** (`/home`): a summary of requests, upcoming calls, availability and the website. It updates as you accept, decline or save elsewhere.

## Direct links

Some states depend on time or history, so they have direct links. Signed out, each one asks you to log in first, then opens.

| Link | Shows |
|---|---|
| `/bookings?intro` | First-time view |
| `/bookings?call=soon`, `/bookings?call=live` | Join window and live call |
| `/bookings?tabs` | Brands/Fans layout |
| `/home?call=soon`, `/home?call=live` | Call notifications |
| `/bookings/availability?tabs` | Availability and pricing tabs |

## Stack and structure

Next.js 16 (App Router), React 19, TypeScript (strict), Tailwind CSS 4. Route handlers under `src/app/api` serve mock data and validate every request body. There is no database: changes are kept in memory while you move between pages and reset on reload.

```
src/app            routes and API handlers
src/components/ui  shared UI (button, field, modal, toast, checkbox, avatar)
src/features       one folder per flow: auth, bookings, availability, website, dashboard
src/server         mock data, rules and the session cookie
src/proxy.ts       redirects for protected pages
tests/unit         flow, rule, session and API tests (Vitest, Testing Library)
tests/visual       screenshot comparison with the Figma frames, plus sign-in and log-out in a real browser (Playwright)
```

## Checks

```bash
npm run check        # types, lint, 33 unit tests, production build
npm run test:visual  # 44 screenshots compared with the design, plus 3 access tests
```

The unit tests cover the normal case, an edge case and a failure for each flow. For sessions that means a valid cookie, an expired one and a forged one. The visual tests compare against PNG exports of the Figma frames, kept in `../design-data/screens` outside this repository, so they run only where those exports exist.

## Deploy

On Vercel: import the repository and deploy; no build settings are needed. Add an environment variable `SESSION_SECRET` with a long random value (for example from `openssl rand -base64 32`). Without it a built-in demo secret is used, which is fine locally but not for a real site.

## Differences from the design

- **Screen sizes.** The design is desktop only (1440px). The app also works down to phone width without sideways scrolling, and dialogs shrink to fit. Below 1024px the sidebar is hidden.
- **Inconsistent frames.** Where frames disagree, the app keeps one consistent version: one frame draws the sign-in card lower than the others, one hides the statistic cards behind the ⋯ menu, and some availability frames leave out the barter card.
- **Screens with no design.** Sidebar items without a design say "Coming soon" and are disabled. Pricing shows a placeholder.
- **Additions.** The Home dashboard is an addition: the design has no frame for it.
- **Landing page content.** The design's landing frame is a lo-fi placeholder ("Lo-Fi Dummy Headline", "Nav 1–4", an image box). The app keeps its layout but uses real product copy and a screenshot of the app, and leaves out the placeholder nav.
- **Call alerts.** The design notes say the "starts soon" and "call started" alerts appear on any dashboard page at the right time. With fixed demo data there is no real clock to trigger them, so they open from the direct links above.
- **Visual only.** Google and Apple sign-in buttons look right but do nothing.
- **Log out** has no design; it is a small menu above the account block in the sidebar.
