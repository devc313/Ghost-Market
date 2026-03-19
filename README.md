# Ghost Market

A premium, frontend-only storefront concept for gaming-adjacent digital products.

Built with **Next.js**, **TypeScript**, **Tailwind CSS v4**, and **React 19**, this project focuses on high-quality merchandising, polished product presentation, and believable commerce UX without requiring a backend.

## Overview

Ghost Market is designed as a presentation-ready storefront shell. It includes a branded landing page, a filterable catalog, richer product detail pages, a mock checkout flow, an account dashboard demo, and support/about surfaces that already feel connected as one product system.

The current version is intentionally **frontend-only**:

- no real authentication
- no live payment integration
- no backend or database
- no admin panel yet

Instead, the app uses structured mock data and realistic UI states so the experience still feels like a real digital commerce product.

## Features

- Premium dark-mode visual direction
- Responsive landing page with merchandising sections
- Filterable shop/catalog experience
- Quick product preview modal
- Rich product detail pages with plan cards, trust blocks, and release timeline
- Mock cart drawer with localStorage persistence
- Mock checkout and order success flow
- Account dashboard demo with orders, downloads, plans, and support states
- Support and about pages designed to feel product-aware

## Pages

- `/` - landing page
- `/shop` - catalog with filters, sorting, and quick preview
- `/shop/[slug]` - static product detail pages
- `/checkout` - mock checkout flow
- `/checkout/success` - mock post-purchase success state
- `/account` - account dashboard demo
- `/support` - support center demo
- `/about` - brand and concept overview

## Tech Stack

- [Next.js 16](https://nextjs.org/)
- [React 19](https://react.dev/)
- [TypeScript](https://www.typescriptlang.org/)
- [Tailwind CSS v4](https://tailwindcss.com/)
- [Lucide React](https://lucide.dev/)

## Getting Started

### 1. Install dependencies

```bash
npm install
```

### 2. Run the development server

```bash
npm run dev
```

### 3. Open the app

Visit [http://localhost:3000](http://localhost:3000)

## Available Scripts

```bash
npm run dev
npm run build
npm run start
npm run lint
```

## Project Goals

This project is meant to:

- feel premium and presentation-ready
- demonstrate strong frontend product thinking
- simulate a believable commerce experience with mock data
- stay modular enough for a future backend integration

## Future Expansion

Possible next steps:

- real authentication
- Stripe integration
- backend-driven product data
- order management
- license/download delivery logic
- admin dashboard
- support ticketing system

## Author

Built by [@devc313](https://github.com/devc313)
