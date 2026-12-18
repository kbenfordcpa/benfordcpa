---
name: Benford Consulting (design sample)
description: A savings passbook kept faithfully all year, for a CPA practice in Florence, AL.
colors:
  cover-cloth: "#0b2850"
  blue: "#0a2a55"
  blue-ink: "#042143"
  cobalt: "#1f5fd6"
  sky: "#a9c8f5"
  pale: "#e9eff8"
  paper: "#ffffff"
  ink: "#111723"
  muted: "#4a5568"
  rule: "#d5dce6"
  teller-red: "#b3261e"
typography:
  display:
    fontFamily: "Spectral, Georgia, serif"
    fontSize: "clamp(36px, 5.2vw, 60px)"
    fontWeight: 600
    lineHeight: 1.08
    letterSpacing: "-0.01em"
  headline:
    fontFamily: "Spectral, Georgia, serif"
    fontSize: "clamp(28px, 3.4vw, 42px)"
    fontWeight: 600
    lineHeight: 1.08
  title:
    fontFamily: "Spectral, Georgia, serif"
    fontSize: "23px"
    fontWeight: 600
    lineHeight: 1.2
  body:
    fontFamily: "Atkinson Hyperlegible Next, system-ui, sans-serif"
    fontSize: "17px"
    fontWeight: 400
    lineHeight: 1.6
  entry:
    fontFamily: "Courier Prime, Courier New, monospace"
    fontSize: "13px"
    fontWeight: 700
rounded:
  sm: "4px"
  book: "6px"
spacing:
  band: "clamp(56px, 8vw, 112px)"
  gutter: "max(5vw, 16px)"
components:
  button-primary:
    backgroundColor: "{colors.blue}"
    textColor: "{colors.paper}"
    rounded: "{rounded.sm}"
    padding: "0 22px"
    height: "46px"
  button-primary-hover:
    backgroundColor: "#051a36"
  button-light:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.blue-ink}"
    rounded: "{rounded.sm}"
    height: "46px"
  teller-stamp:
    textColor: "{colors.teller-red}"
    typography: "{typography.entry}"
    rounded: "3px"
    padding: "1px 6px"
---

# Design System: Benford Consulting (design sample)

Scope: everything under `/sample` (`src/app/sample/sample.css`, scoped to `.sx`). The live site keeps its own system.

## Overview

**Creative North Star: "The Savings Passbook"**

Stewardship means keeping faithful entries all year, not appearing once in April. So the site is a savings passbook opened to the client's account page. The covers are dark blue buckram cloth. The pages are white with a faint blue security tint. The year is written as ruled entries, each with a red teller stamp and a drawn tick.

The world turns down the category's navy-and-gold "trusted advisor" hero, stock handshakes, and metric tiles. It has no testimonials or counts, because the practice has none yet. Proof comes from real things: Kolby's photo, real services, and public federal dates.

**Key Characteristics:**
- Cover cloth for every dark band (page heads, How it works, call band, footer), each edged with a dashed stitch.
- White interior pages carry the guilloche security tint (home account page, contact form card).
- Ruled rows with a heavy 2px head rule, like a passbook page.
- Red teller stamps and typewritten dates are the only places the monospace face appears.

## Colors

One dark blue family on white, with a single red that belongs only to stamps.

### Primary
- **Cover Cloth** (#0b2850): the background of every cloth band, under the woven tile.
- **Account Blue** (#0a2a55): primary buttons and solid fills.
- **Blue Ink** (#042143): headings, head rules, ticks, and text on light buttons. It matches the logo's ink.

### Secondary
- **Cobalt** (#1f5fd6): inline links and focus rings. It is also the stroke color of the security tint, at 10% opacity.
- **Sky** (#a9c8f5): crumbs and small text on cloth.

### Tertiary
- **Teller Red** (#b3261e; #ff9a8f in dark mode): stamp ink only.

### Neutral
- **Paper** (#ffffff; #14243d in dark mode): interior pages.
- **Pale** (#e9eff8): the desk the passbook rests on, and hover fills.
- **Ink** (#111723), **Muted** (#4a5568), **Rule** (#d5dce6).

**The Stamp Ink Rule.** Red appears only as a teller stamp. Never use it for buttons, errors-as-decoration, or emphasis.

## Typography

**Display Font:** Spectral (Georgia fallback). It is a bookish serif for headings, cover lettering and the italic tagline.
**Body Font:** Atkinson Hyperlegible Next (system-ui fallback). It is set for reading at 17px.
**Label/Mono Font:** Courier Prime. It is used only for dates, entry stamps, passbook field labels and the phone number, which are data.

### Hierarchy
- **Display** (600, clamp 36–60px, 1.08): the page H1. On the home page it sits at clamp 32–48px.
- **Headline** (600, clamp 28–42px): section heads.
- **Title** (600, 23px, 1.2): list items and step titles.
- **Body** (400, 17px, 1.6, max 66ch): reading copy. The intro lede is capped at 34em.
- **Entry** (Courier Prime 700, 13px): stamps and column heads.

**The Data Not Costume Rule.** Monospace marks data: a date, an entry or a number. It is never used for prose or captions.

## Layout

The wrap is a 1240px max width with `max(5vw, 16px)` gutters. Bands are padded `clamp(56px, 8vw, 112px)` vertically. Two-column splits (1:1, 2:1, 3:2) collapse at 860px.

On the home page, the passbook spread runs up to 1320px. It is split 0.85 : 1.15, with the cover on the left and the account page on the right. It stacks below 960px. On narrow screens the account page comes first, and the opener form moves above the entries so the primary action is in the first viewport.

## Elevation & Depth

The system is mostly flat, with tonal layering. One shadow lifts the whole passbook off the desk: `0 1px 0 rgba(4,33,67,.08), 0 18px 40px -18px rgba(4,33,67,.45)`. The mounted photo has a small print shadow: `0 6px 14px -6px rgba(0,0,0,.6)`. Nothing else is raised.

**The One Object Rule.** Only physical objects (the book, the photo print) cast shadows. Bands and lists never do.

## Shapes

Corners are a quiet 4px on buttons and inputs, and 6px on the book. Rules carry the structure: a 2px Blue Ink head rule and 1px Rule-colored row rules. The stitch is a 2px dashed line, `rgba(214,226,244,.55)`. On cloth bands it sits 12px inside the edge. On the passbook it is the seam between cover and page. The photo is held by four paper photo corners.

## Components

- **Passbook spread** (signature): the cloth cover holds the photo in corners, the account-holder and branch fields, and Luke 16:10 in tone-on-tone italic. The white tinted page holds the H1, the tagline, the entries table and the opener.
- **Entries table**: Date | Entry | tick. It has a Courier column head over a 2px rule. The caption sits below: "Typical federal dates; your dates depend on your return."
- **Teller stamp**: Teller Red Courier 700 in a 1.5px box, rotated −2° (+1.5° on even rows).
- **Tick**: a stroked SVG check in Blue Ink, 2.6px stroke with round caps.
- **Opener form**: a GET to `/sample/contact?interest=…`. It has a labeled select bordered in Blue Ink and a primary button. The contact page preselects the interest.
- **Buttons**: primary (Account Blue, white text, hover #051a36) and light (white, Blue Ink text, hover Pale). Both are 46px tall with 4px corners.
- **Ruled service list**: rows hover with a Pale fill that extends sideways through box-shadow, with no layout shift.

**The Signature Motion Rule.** On first view the stamps land one after another (0.34s, ease-out-expo, staggered 0.16s), and each tick draws in after its stamp. Under reduced motion, everything is static.

## Do's and Don'ts

### Do:
- **Do** write the year as entries with stamped dates, using public dates only, and keep the caption about individual returns.
- **Do** use the woven cloth tile and a stitched edge on every dark band.
- **Do** keep Courier Prime to dates, entries and numbers.

### Don't:
- **Don't** fake a pressing with text-shadow emboss or deboss. Let tone carry blind lettering.
- **Don't** add a shaded bar or inset shadow down one side of a panel. The seam is a dashed stitch only.
- **Don't** add testimonials, client counts or credentials beyond CPA and MAcc.
- **Don't** use red outside a teller stamp.
