# N7 — Figma Landing Page (React)

Pixel-accurate implementation of the **N7** Figma prototype, built with **React + Vite + CSS Modules**.

Design reference: [Figma prototype](https://www.figma.com/proto/ktuyhOppLLgLFCZwzQCOBk/N7?node-id=24-3468)

## Run

```bash
npm install
npm run dev
```

## Sections (scroll order)

1. **Hero** — “The new foundation of modern banking”, glass cards, Trusted By logos  
2. **Solutions** — 2×2 grid (CB7, N7, Open Banking, Loan Origination)  
3. **Case Studies** — Carousel with stacked cards  
4. **Cloud Banking** — Core banking + AML dashboard mockup  
5. **KYC Dashboard** — Laptop mockup + feature checklist  
6. **Digital Banking** — 3-column white section with phone mockup  
7. **No legacy IT systems** — Light section + phone  
8. **No traditional branches** — Light section + profile app  
9. **Paperless** — Dark card on light background  
10. **Insights** — Fintech articles grid  
11. **CB7 Hero** — Paperless + marquee ticker  
12. **Footer** — Gradient N7 logo, offices, links  

## Stack

- React 19 · Vite 8 · CSS Modules · Inter font

## Structure

```
src/components/
  Navbar/          Floating pill nav (SOLUTIONS, RESOURCES, ABOUT US)
  Hero/            Main hero + glassmorphism cards
  Solutions/       Product grid
  CaseStudies/     Carousel
  ...
```
