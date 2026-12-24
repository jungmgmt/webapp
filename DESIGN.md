---
name: Lux Pro CEO brief
description: Internal landing brief for what Lux Pro built, in the admin and app palette.
colors:
  canvas: "#f4f0ec"
  sidebar: "#fffcfa"
  ink: "#1c1412"
  ink-soft: "#3d322e"
  muted: "#5c514c"
  border: "#e8dfd8"
  border-strong: "#d4c7bd"
  accent: "#c2185b"
  accent-hover: "#a9144e"
  accent-soft: "#fce4ec"
  accent-mid: "#f3c1d4"
  card: "#ffffff"
  good: "#087443"
  good-soft: "#eaf6ef"
  warn: "#b45309"
  warn-soft: "#fff4e5"
typography:
  display:
    fontFamily: "Newsreader, Georgia, serif"
    fontWeight: 600
  body:
    fontFamily: "DM Sans, ui-sans-serif, system-ui, sans-serif"
    fontWeight: 400
  mono:
    fontFamily: "IBM Plex Mono, ui-monospace, monospace"
rounded:
  sm: "10px"
  md: "12px"
  lg: "16px"
  xl: "20px"
  phone: "36px"
  pill: "999px"
spacing:
  sm: "8px"
  md: "16px"
  lg: "32px"
  xl: "72px"
components:
  button-primary:
    backgroundColor: "{colors.accent}"
    textColor: "#ffffff"
    rounded: "{rounded.pill}"
  button-secondary:
    backgroundColor: "{colors.card}"
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
---

# Design

## Overview

This is an internal CEO brief. The composition follows a SaaS landing page: sticky nav, hero with a product phone, floating cards, stacked feature surfaces, and a dark stats band. The palette and type come from Lux Pro admin and the beautician app.

## Colors

Cream canvas, white cards, ink type, magenta actions. Dark bands use ink, not a foreign green. Soft magenta fills replace the reference’s lavender. Status chips reuse the app’s pending and complete colors.

Muted body text is slightly darker than the app’s `#7a6c66` so small copy stays readable on cream.

## Typography

Newsreader carries headlines. DM Sans carries body and UI. IBM Plex Mono is reserved for costs, counts, and phone numbers.

## Layout

Max content width is about 1120px. Sections alternate quiet cream passages with one dark ink band. The hero is a two-column thesis: copy on the left, beautician phone on the right.

## Signature

The first viewport shows the current beautician home: referral count, pending and complete phones, and a New referral action. Floating cards show a TapMango or Lightspeed match adding 1.

## Motion

Hero copy, phone, and floating cards settle in on load. Later sections reveal on scroll with a short rise and unblur. Staging numbers count up once. Reduced motion keeps everything still and visible.
