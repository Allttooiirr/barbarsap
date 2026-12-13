# NOIR — Barbershop starter

Responsive multi-page barbershop website built with React, Vite, React Router, Three.js and React Three Fiber.

## Run locally
```bash
npm install
npm run dev
```

## Before launch
Edit **src/config.js**:
- shop name, city, address, phone and opening hours
- WhatsApp number in international format, digits only (no +)
- Instagram and map links
- service names/prices and barber profiles

The booking form validates the required fields and opens a pre-filled WhatsApp message. No backend or database is required for the demo.

## Pages
- Home / landing
- Services and pricing
- Barbers
- Gallery
- About
- Contacts + booking form
- 404 page

The 3D hero object is rendered in WebGL. If deploying to Vercel, import the repository and use the default Vite settings.
