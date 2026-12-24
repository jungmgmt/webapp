# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

The primary reader is the CEO, viewing an internal brief of what the team built for Lux Beauty Supply. The page is a walkthrough summary, not a public marketing site and not the operator admin.

## Product Purpose

This site explains Lux Pro in one scroll: what the closed beta does, how a referral counts, how the systems connect, what the stack is, what monthly cost looks like, what is in and out of this ship, and what is still open.

Success is a CEO leaving the page able to say what was built, what it costs to run, and what is not done yet.

## Positioning

Lux Pro is a beautician-only referral sidecar next to TapMango and Lightspeed. A partner saves a client phone. A paid Decatur checkout counts when that phone appears on TapMango or Lightspeed. The client does not install Lux and does not get a Lux discount.

## Operating Context

The source of truth for product rules is `lux-pro-app-production`, especially `docs/referral-sidecar.md` and `lux_pro_app_progress.md`. Staging import facts in the admin README are scale context, not live referral results.

## Constraints

- Internal use only.
- Current product lock: count only, Decatur only, one pending phone, one-month window, no customer Lux app.
- Cost figures are planning estimates from project docs, not invoices.
- Do not show customer PII, tokens, or live sale data.
- Visual palette follows the admin dashboard and beautician app: cream canvas, ink type, magenta accent.

## Brand Commitments

Admin and app tokens: canvas `#f4f0ec`, ink `#1c1412`, muted `#7a6c66`, border `#e8dfd8`, accent `#c2185b`, accent soft `#fce4ec`. Admin type: Newsreader for display, DM Sans for body.

The CEO brief layout follows the TrueCaller-style reference the user supplied: large headline, product mock, floating proof cards, feature surfaces, and a dark stats band. Color comes from Lux, not from that reference.

## Open Decisions

- Real invoices may replace planning cost estimates later.
- Vercel plan cost is not recorded in the project docs.
