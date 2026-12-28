---
name: Al-Asar Chambers
description: An editorial visual system for the Al-Asar Law Firm public website.
colors:
  primary: "#17362f"
  deep: "#102c26"
  paper: "#f7f4ed"
  paper-deep: "#ede8dd"
  muted: "#475c54"
  brass: "#ad8751"
  line: "#d6d0c2"
  sage: "#c5ddc8"
typography:
  display:
    fontFamily: "Source Serif 4, Georgia, Times New Roman, serif"
    fontSize: "clamp(2.7rem, 5.2vw, 5.4rem)"
    fontWeight: 500
    lineHeight: 1.04
    letterSpacing: "-0.04em"
  body:
    fontFamily: "Public Sans, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.65
  urdu:
    fontFamily: "Noto Sans Arabic, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.65
rounded:
  sm: "3px"
  md: "6px"
spacing:
  sm: "8px"
  md: "24px"
  section: "clamp(64px, 8vw, 120px)"
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.paper}"
    rounded: "{rounded.sm}"
    padding: "10px 22px"
  button-primary-hover:
    backgroundColor: "#285545"
    textColor: "#ffffff"
---

## Overview
The chambers identity pairs warm paper surfaces with deep forest green, restrained brass details and documentary photography. The homepage places the firm’s legal services alongside its chambers image.

## Colors
Use paper for reading surfaces, forest for primary actions and dark sections, muted green for supporting text, and brass for fine rules and focus indicators. Sage provides contrast on dark surfaces.

## Typography
Source Serif 4 carries English headlines. Public Sans serves navigation and body text. Noto Sans Arabic provides Urdu typography with generous line height. Preserve right-to-left reading order.

## Layout
Use a two-column homepage introduction on larger screens and a stacked layout on phones. Align sections to the shared container and give reading content a comfortable measure.

## Elevation & Depth
Use thin rules to separate content. Reserve subtle shadows for the sticky header and interactive overlays.

## Shapes
Controls use restrained corners. Circular controls are reserved for compact icon actions.

## Components
Primary buttons lead to the main action. Text links provide secondary navigation. Practice accordions expose their expanded state and respond to keyboard activation. Page banners retain a readable scrim over photography.

## Do's and Don'ts
Do use existing chambers imagery and clear action labels. Do preserve English and Urdu parity. Avoid long scroll-controlled interactions for essential practice information.
